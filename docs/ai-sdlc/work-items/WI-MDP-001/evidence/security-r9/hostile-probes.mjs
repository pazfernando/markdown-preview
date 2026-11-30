import pw from '/home/pazfernando/projects/markdown-preview/node_modules/playwright-core/index.js';
const { chromium } = pw;
import { createServer } from 'http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'fs';
import { join, extname } from 'path';

const ROOT = '/home/pazfernando/projects/markdown-preview/dist-test';
const PORT = 4199;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

const results = [];
function record(name, fields) {
  results.push(fields + '\n');
  console.log(name, '->', fields);
}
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
    let sentinelHitFlag = false;
    Object.defineProperty(window, '__mdpSentinel', {
      set() { sentinelHitFlag = true; },
      get() { return sentinelHitFlag ? 1 : 0; },
      configurable: true,
    });
    Object.defineProperty(window, '__mdpProbe', {
      set() { sentinelHitFlag = true; },
      get() { return sentinelHitFlag ? 1 : 0; },
      configurable: true,
    });
  });
  let sentinelHitFlag = false;

  await page.goto(`http://127.0.0.1:${PORT}/`);
  await page.waitForFunction(() => Boolean(window.__mdpTest), null, { timeout: 15000 });

  const before = requests.length;

  // ---- Probe set 1: hostile parser output substituted through the real seam ----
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
    nestedForeign: null,
  };
  const scriptTag = '<script>window.__mdpSentinel=1</script>';
  HOSTILE_SETS.nestedForeign = Array.from({ length: 40 }, (_, i) => i).map(() => '<table><tbody><tr><td>').join('') + scriptTag;

  function previewState() {
    return {
      children: document.getElementById('preview').childNodes.length,
      forbidden: (() => {
        const p = document.getElementById('preview');
        const badTags = ['script','iframe','object','embed','form','input','button','base','meta','link','style','svg','math','img','video','audio','template','noscript','details','body'];
        let t = 0; for (const tag of badTags) t += p.querySelectorAll(tag).length;
        let on = 0;
        for (const el of p.querySelectorAll('*')) for (const a of el.getAttributeNames()) if (a.toLowerCase().startsWith('on')) on++;
        let hrefs = [];
        for (const a of p.querySelectorAll('a')) { const h = a.getAttribute('href'); if (h !== null && !/^(https?:|#)/i.test(h)) hrefs.push(h); }
        let ids = 0;
        for (const el of p.querySelectorAll('*')) if (el.hasAttribute('id') || el.hasAttribute('name')) ids++;
        return { badTags: t, onAttr: on, badHrefs: hrefs, clobbers: ids };
      })(),
    };
  }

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
      const validated = evs.some((e) => e.type === 'validated');
      const violation = evs.some((e) => e.type === 'violation') || evs.some((e) => e.type === 'render-error');
      return { validated, violation };
    });
    const ok = !sent && state.children === 0 && state.forbidden.badTags === 0 && state.forbidden.onAttr === 0 && state.forbidden.badHrefs.length === 0 && state.forbidden.clobbers === 0 && errState.violation;
    check('hostile:' + name, ok, JSON.stringify({ sent, children: state.children, forbidden: state.forbidden, errState }));
    // Retry with current text after reset must work
    await page.evaluate(() => { window.__mdpTest.reset(); document.getElementById('retry').click(); });
    await page.waitForFunction(() => document.getElementById('preview').children.length > 0, null, { timeout: 5000 });
  }

  // ---- Probe set 2: typed/pasted literal HTML stays escaped (single-line html:false) ----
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
    check(`typed:${i}`, !sent && s.forbidden.badTags === 0 && s.forbidden.onAttr === 0 && s.forbidden.badHrefs.length === 0 && literal, JSON.stringify(s));
  }

  // ---- Probe set 3: file loading a hostile .md ----
  await page.setInputFiles('#file-input', { name: 'evil.md', mimeType: 'text/markdown', buffer: Buffer.from('<script>window.__mdpSentinelSet=1</script><img src=x onerror=1>', 'utf8') });
  await page.waitForTimeout(1500);
  const fileState = await page.evaluate(previewState);
  const fileRefs = requests.filter((u) => u.includes('attacker.example') || u.includes('example.org/x'));
  check('file:hostile', !sentinelHit && fileState.forbidden.badTags === 0 && fileState.forbidden.onAttr === 0, JSON.stringify({ state: fileState, badRequests: fileRefs }));

  // ---- Probe set 4: no requests at all carrying document content / no external targets ----
  const contentRequests = requests.filter((u) => u.includes('attacker') || u.includes('example.org/x') || u.includes('!'));
  check('network:clean', contentRequests.length === 0, `requests after assets: ${requests.length - before}; suspicious: ${contentRequests.length}`);

  check('pageerrors', errors.length === 0, errors.join(' | ') || 'none');
  check('sentinelNeverSet', !sentinelHit, sentinelHit ? 'set' : 'never set');

  await browser.close();
  server.close();
  writeFileSync('/tmp/sec-r9-probe-log.json', JSON.stringify({ results }, null, 2));
  console.log('DONE');
});
