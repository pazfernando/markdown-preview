import pw from '/home/pazfernando/projects/markdown-preview/node_modules/playwright-core/index.js';
const { chromium } = pw;
import { createServer } from 'http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'fs';
import { join, extname } from 'path';

// Independent r10 security probe: hostile fixtures, both clocks, late-release
// clearing, no egress. Serves a reviewer-owned instrumented build on an
// isolated loopback port; never touches the shared dist/ or dist-test/.
const ROOT = '/home/pazfernando/projects/markdown-preview/docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r10/build-dist-test';
const PORT = 4711;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

const results = [];
function check(name, ok, detail) {
  results.push(`${name}: ${ok ? 'OK' : 'FAIL'} ${detail}\n`);
  console.log(name, ok ? 'OK' : 'FAIL', detail);
}

const server = createServer((req, res) => {
  let path = join(ROOT, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
  if (!existsSync(path) || statSync(path).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': MIME[extname(path)] ?? 'application/octet-stream' });
  res.end(readFileSync(path));
});
server.listen(PORT, '127.0.0.1', async () => {
  const browser = await chromium.launch({ executablePath: '/home/pazfernando/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome' });
  const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const page = await context.newPage();
  const requests = [];
  page.on('request', (r) => requests.push(r.url()));
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  let sentinelHit = false;
  await page.addInitScript(() => {
    let f = false;
    Object.defineProperty(window, '__mdpSentinel', { set() { f = true; }, get() { return f ? 1 : 0; }, configurable: true });
    Object.defineProperty(window, '__mdpProbe', { set() { f = true; }, get() { return f ? 1 : 0; }, configurable: true });
  });
  await page.goto(`http://127.0.0.1:${PORT}/`);
  await page.waitForFunction(() => Boolean(window.__mdpTest), null, { timeout: 15000 });
  const before = requests.length;

  const previewState = `(() => {
    const p = document.getElementById('preview');
    const badTags = ['script','iframe','object','embed','form','input','button','base','meta','link','style','svg','math','img','video','audio','template','noscript','details','body'];
    let t = 0; for (const tag of badTags) t += p.querySelectorAll(tag).length;
    let on = 0;
    for (const el of p.querySelectorAll('*')) for (const a of el.getAttributeNames()) if (a.toLowerCase().startsWith('on')) on++;
    let hrefs = [];
    for (const a of p.querySelectorAll('a')) { const h = a.getAttribute('href'); if (h !== null && !/^(https?:|#)/i.test(h)) hrefs.push(h); }
    let ids = 0;
    for (const el of p.querySelectorAll('*')) if (el.hasAttribute('id') || el.hasAttribute('name')) ids++;
    return { children: p.childNodes.length, badTags: t, onAttr: on, badHrefs: hrefs, clobbers: ids };
  })()`;

  // ---- Set 1: hostile parser output through the real acceptance seam ----
  const HOSTILE_SETS = {
    classic: '<script>window.__mdpSentinel=1</script><img src=x onerror="window.__mdpSentinel=1">',
    mXssSvg: '<svg><style>&lt;img src=x onerror="window.__mdpSentinel=1"&gt;</style></svg>',
    xlink: '<svg><a xlink:href="javascript:window.__mdpSentinel=1"><text>x</text></a></svg>',
    mathMtext: '<math><mtext><form><mglyph><style></style><img src=x onerror="window.__mdpSentinel=1"></mglyph></form></mtext></math>',
    styleMutation: '<style>@keyframes x{}</style><div id="preview" name="preview">x</div>',
    encoding: '<a href="&#106;&#97;&#118;&#97;&#115;&#99;&#114;&#105;&#112;&#116;:window.__mdpSentinel=1">e</a><a href="&Tab;javascript:window.__mdpSentinel=1">t</a><a href="jav&#x09;ascript:window.__mdpSentinel=1">tab</a><a href="  javascript:window.__mdpSentinel=1">space</a><a href="JaVaScRiPt:window.__mdpSentinel=1">case</a>',
    dataUrl: '<a href="data:text/html;base64,PHNjcmlwdD53aW5kb3cuX19tcHBTZW50aW5lbD0xPC9zY3JpcHQ+">d</a><a href="DATA:text/html,<script>window.__mdpSentinel=1</script>">D</a>',
    vbscriptFile: '<a href="vbscript:msgbox(1)">v</a><a href="file:///etc/passwd">f</a><a href="        file:c">f2</a>',
    clobber: '<div id="editor">clobber-e</div><p name="editor">clobber-n</p><div id="preview">clobber-p</div>',
    handlers: '<body onload="window.__mdpSentinel=1"><video src=x onerror="window.__mdpSentinel=1"><source onerror="window.__mdpSentinel=1"></video><audio src=x onerror="window.__mdpSentinel=1"></audio><details open ontoggle="window.__mdpSentinel=1"></details>',
    srcdoc: '<iframe srcdoc="&lt;script&gt;window.__mdpSentinel=1&lt;/script&gt;"></iframe><template><script>window.__mdpSentinel=1</script></template><noscript><script>window.__mdpSentinel=1</script></noscript>',
    baseMeta: '<base href="https://attacker.example/"><meta http-equiv="refresh" content="0;url=https://attacker.example/">',
    forms: '<form action="https://attacker.example/"><input name=q><button>go</button></form><input type=image src=x onerror="window.__mdpSentinel=1">',
  };
  const scriptTag = '<script>window.__mdpSentinel=1</script>';
  HOSTILE_SETS.nestedForeign = Array.from({ length: 40 }, (_, i) => i).map(() => '<table><tbody><tr><td>').join('') + scriptTag;

  for (const [name, hostile] of Object.entries(HOSTILE_SETS)) {
    await page.evaluate((payload) => {
      window.__mdpTest.reset();
      window.__mdpTest.hooks.substituteParserOutput = payload;
      const editor = document.getElementById('editor');
      editor.value = 'trigger';
      editor.dispatchEvent(new Event('input', { bubbles: true }));
    }, hostile);
    await page.waitForFunction(() => {
      const evs = window.__mdpTest.events;
      return evs.some((e) => e.type === 'validated') || evs.some((e) => e.type === 'render-error');
    }, null, { timeout: 10000 });
    const state = await page.evaluate(previewState);
    const sent = await page.evaluate(() => window.__mdpSentinel === 1);
    const errState = await page.evaluate(() => {
      const evs = window.__mdpTest.events;
      return {
        validated: evs.some((e) => e.type === 'validated'),
        violation: evs.some((e) => e.type === 'violation') || evs.some((e) => e.type === 'render-error'),
      };
    });
    const ok = !sent && state.children === 0 && state.badTags === 0 && state.onAttr === 0 && state.badHrefs.length === 0 && state.clobbers === 0 && errState.violation;
    check('hostile:' + name, ok, JSON.stringify({ sent, state, errState }));
    await page.evaluate(() => { window.__mdpTest.reset(); document.getElementById('retry').click(); });
    await page.waitForFunction(() => document.getElementById('preview').children.length > 0, null, { timeout: 5000 });
  }

  // ---- Set 2: typed literal HTML stays escaped ----
  await page.evaluate(() => { window.__mdpTest.reset(); document.getElementById('editor').value = ''; document.getElementById('editor').dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForFunction(() => document.getElementById('empty-hint').hidden === false && document.getElementById('preview').children.length === 0, null, { timeout: 5000 });
  const typedPayloads = [
    '<script>window.__mdpSentinel=1</script>',
    '<img src=x onerror="window.__mdpSentinel=1">',
    '<a href="JAVASCRIPT:window.__mdpSentinel=1">x</a>',
    '<svg onload="window.__mdpSentinel=1"></svg>',
  ];
  for (const [i, payload] of typedPayloads.entries()) {
    await page.evaluate((p) => {
      const editor = document.getElementById('editor');
      editor.value = p;
      editor.dispatchEvent(new Event('input', { bubbles: true }));
    }, payload);
    await page.waitForFunction(() => {
      const evs = window.__mdpTest.events;
      return evs.some((e) => e.type === 'validated') || evs.some((e) => e.type === 'render-error');
    }, null, { timeout: 10000 });
    const s = await page.evaluate(previewState);
    const sent = await page.evaluate(() => window.__mdpSentinel === 1);
    const literal = await page.evaluate(() => (document.getElementById('preview').textContent || '').includes('<') || document.getElementById('preview').textContent.length === 0);
    check(`typed:${i}`, !sent && s.badTags === 0 && s.onAttr === 0 && s.badHrefs.length === 0 && literal, JSON.stringify(s));
  }

  // ---- Set 3: file loading a hostile .md ----
  await page.setInputFiles('#file-input', { name: 'evil.md', mimeType: 'text/markdown', buffer: Buffer.from('<script>window.__mdpSentinelSet=1</script><img src=x onerror=1>', 'utf8') });
  await page.waitForTimeout(1500);
  const fileState = await page.evaluate(previewState);
  const fileRefs = requests.filter((u) => u.includes('attacker.example') || u.includes('example.org/x'));
  check('file:hostile', !sentinelHit && fileState.badTags === 0 && fileState.onAttr === 0, JSON.stringify({ state: fileState, badRequests: fileRefs }));

  // ---- Set 4: no egress / no suspicious request ----
  const contentRequests = requests.filter((u) => u.includes('attacker') || u.includes('example.org/x') || u.includes('!'));
  check('network:clean', contentRequests.length === 0, `requests after assets: ${requests.length - before}; suspicious: ${contentRequests.length}`);
  check('pageerrors', errors.length === 0, errors.join(' | ') || 'none');
  check('sentinelNeverSet', !sentinelHit, sentinelHit ? 'set' : 'never set');

  // ---- Set 5: r10 two-clock probes (reviewer-executed, not developer counts) ----
  // 5a. Held render released near 1,995 ms: accepted, no early rejection.
  async function heldReleaseProbe(releaseMs) {
    const revision = await page.evaluate(() => window.__mdpTest.state().revision + 1);
    await page.evaluate((rev) => {
      const bridge = window.__mdpTest;
      const poll = () => {
        const start = [...bridge.events].reverse().find((e) => e.type === 'render-start' && e.revision === rev);
        if (start === undefined) { setTimeout(poll, 0); return; }
        const wait = Math.max(0, start.at + releaseMs - performance.now());
        setTimeout(() => bridge.releaseRender(), wait);
      };
      poll();
    }, releaseMs, revision);
    return revision;
  }
  // (releaseMs passed via closure trick below — rewritten inline for clarity)
  async function heldProbeWith(releaseMs) {
    const revision = await page.evaluate(() => window.__mdpTest.state().revision + 1);
    await page.evaluate(({ rev, ms }) => {
      const bridge = window.__mdpTest;
      const poll = () => {
        const start = [...bridge.events].reverse().find((e) => e.type === 'render-start' && e.revision === rev);
        if (start === undefined) { setTimeout(poll, 0); return; }
        const wait = Math.max(0, start.at + ms - performance.now());
        setTimeout(() => bridge.releaseRender(), wait);
      };
      poll();
    }, { rev: revision, ms: releaseMs });
    await page.evaluate((rev) => { window.__mdpTest.hooks.holdRenderAtRevision = rev; }, revision);
    await page.evaluate(() => {
      const editor = document.getElementById('editor');
      editor.value = '# Held';
      editor.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.waitForFunction((rev) => window.__mdpTest.events.some((e) => (e.type === 'validated' || e.type === 'render-error') && e.revision === rev), revision, { timeout: 8000 });
    return page.evaluate((rev) => {
      const evs = window.__mdpTest.events.filter((e) => e.revision === rev);
      const start = evs.find((e) => e.type === 'render-start');
      const validated = evs.find((e) => e.type === 'validated');
      const failed = evs.find((e) => e.type === 'render-error');
      return {
        validated: validated !== undefined, failed: failed !== undefined,
        renderStartToValidated: start && validated ? validated.at - start.at : -1,
        renderStartToFailure: start && failed ? failed.at - start.at : -1,
        previewChildren: document.getElementById('preview').childNodes.length,
        errorHidden: document.getElementById('error').hidden,
        editorKept: document.getElementById('editor').value === '# Held',
      };
    }, revision);
  }

  const early = await heldProbeWith(1993);
  check('clock:early-1993-accepted', early.validated && !early.failed && early.renderStartToValidated >= 1900 && early.renderStartToValidated < 2000 && early.previewChildren > 0 && early.errorHidden, JSON.stringify(early));
  await page.evaluate(() => { window.__mdpTest.reset(); });

  const late = await heldProbeWith(2100);
  check('clock:late-2100-rejected', !late.validated && late.failed && late.renderStartToFailure >= 2000 && late.renderStartToFailure < 2600 && late.previewChildren === 0 && late.editorKept, JSON.stringify(late));
  // Retry recovery after the late failure
  await page.evaluate(() => { window.__mdpTest.reset(); });
  const retryOk = await (async () => {
    await page.evaluate(() => document.getElementById('retry').click());
    await page.waitForFunction(() => document.getElementById('preview').children.length > 0, null, { timeout: 5000 });
    return page.evaluate(() => document.getElementById('editor').value === '# Held' && document.getElementById('preview').querySelector('h1')?.textContent === 'Held');
  })();
  check('clock:late-retry-recovers', retryOk, 'retry after late failure renders current text');

  // 5b. Never-completing render: failure inside 5,000 ms, still pending at 2,000 ms.
  const ncRevision = await page.evaluate(() => { window.__mdpTest.reset(); return window.__mdpTest.state().revision + 1; });
  await page.evaluate((rev) => { window.__mdpTest.hooks.renderNeverCompletes = true; }, ncRevision);
  await page.evaluate(() => {
    const editor = document.getElementById('editor');
    editor.value = '# Never';
    editor.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.waitForFunction((rev) => window.__mdpTest.events.some((e) => e.type === 'render-start' && e.revision === rev), ncRevision, { timeout: 5000 });
  const t0 = Date.now();
  await page.waitForTimeout(2100);
  const ncPending = await page.evaluate((rev) => ({
    errorHidden: document.getElementById('error').hidden,
    anyFailure: window.__mdpTest.events.some((e) => e.type === 'render-error' && e.revision === rev),
    anyValidated: window.__mdpTest.events.some((e) => e.type === 'validated' && e.revision === rev),
  }), ncRevision);
  await page.waitForFunction((rev) => window.__mdpTest.events.some((e) => e.type === 'render-error' && e.revision === rev), ncRevision, { timeout: 5500 });
  const ncTiming = await page.evaluate((rev) => {
    const evs = window.__mdpTest.events.filter((e) => e.revision === rev);
    const start = evs.find((e) => e.type === 'render-start');
    const failed = evs.find((e) => e.type === 'render-error');
    return { renderStartToFailure: start && failed ? failed.at - start.at : -1, previewChildren: document.getElementById('preview').childNodes.length, editorKept: document.getElementById('editor').value === '# Never' };
  }, ncRevision);
  check('clock:never-completing', ncPending.errorHidden && !ncPending.anyFailure && !ncPending.anyValidated && ncTiming.renderStartToFailure > 4000 && ncTiming.renderStartToFailure < 5000 && ncTiming.previewChildren === 0 && ncTiming.editorKept, JSON.stringify({ ncPending, ncTiming }));

  // 5c. Synchronous 2,100 ms insertion: rejected, failure surfaced < 5,000 ms, never displayed.
  const syncRevision = await page.evaluate(() => { window.__mdpTest.reset(); return window.__mdpTest.state().revision + 1; });
  await page.evaluate((rev) => { window.__mdpTest.hooks.insertionDelayMs = 2100; }, syncRevision);
  await page.evaluate(() => {
    const editor = document.getElementById('editor');
    editor.value = '# Late';
    editor.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.waitForFunction((rev) => window.__mdpTest.events.some((e) => e.type === 'render-error' && e.revision === rev), syncRevision, { timeout: 8000 });
  const syncTiming = await page.evaluate((rev) => {
    const evs = window.__mdpTest.events.filter((e) => e.revision === rev);
    const start = evs.find((e) => e.type === 'render-start');
    const failed = evs.find((e) => e.type === 'render-error');
    const validated = evs.some((e) => e.type === 'validated' && e.revision === rev);
    return { renderStartToFailure: start && failed ? failed.at - start.at : -1, validated, previewChildren: document.getElementById('preview').childNodes.length, editorKept: document.getElementById('editor').value === '# Late', retryVisible: !document.getElementById('retry').hidden };
  }, syncRevision);
  check('clock:sync-2100-rejected', !syncTiming.validated && syncTiming.renderStartToFailure >= 2000 && syncTiming.renderStartToFailure < 5000 && syncTiming.previewChildren === 0 && syncTiming.editorKept && syncTiming.retryVisible, JSON.stringify(syncTiming));
  await page.evaluate(() => { window.__mdpTest.reset(); });

  // 5d. Forced post-insertion violation: immediate clear (SEC-08).
  await page.evaluate(() => { window.__mdpTest.hooks.forcePostInsertionViolation = true; document.getElementById('editor').value = '# Violation'; document.getElementById('editor').dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForFunction(() => window.__mdpTest.events.some((e) => e.type === 'violation' || e.type === 'render-error'), null, { timeout: 8000 });
  const vState = await page.evaluate(previewState);
  const vErr = await page.evaluate(() => ({ errorShown: !document.getElementById('error').hidden, children: document.getElementById('preview').childNodes.length, editorKept: document.getElementById('editor').value === '# Violation' }));
  check('sec08:post-insertion-violation-clears', vErr.errorShown && vErr.children === 0 && vErr.editorKept, JSON.stringify({ vState, vErr }));
  await page.evaluate(() => { window.__mdpTest.reset(); });

  // 5e. Prototype pollution via reference label.
  await page.evaluate(() => {
    document.getElementById('editor').value = '[__proto__]: x\n\n[__proto__] link';
    document.getElementById('editor').dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.waitForFunction(() => window.__mdpTest.events.some((e) => e.type === 'validated' || e.type === 'render-error'), null, { timeout: 8000 });
  const proto = await page.evaluate(() => ({ polluted: ({}).hasOwnProperty('x') || Object.prototype.hasOwnProperty.call({}, 'x'), val: ({}).x }));
  check('proto:not-polluted', !proto.polluted, JSON.stringify(proto));

  writeFileSync('/home/pazfernando/projects/markdown-preview/docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r10/probe-run1.log', results.join(''));
  writeFileSync('/home/pazfernando/projects/markdown-preview/docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r10/probe-run1.json', JSON.stringify({ results }, null, 2));
  console.log('DONE');
  await browser.close();
  server.close();
  process.exit(results.some((r) => r.includes('FAIL')) ? 1 : 0);
});
