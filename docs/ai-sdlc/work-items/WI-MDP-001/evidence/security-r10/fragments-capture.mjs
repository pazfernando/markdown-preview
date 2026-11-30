import pw from '/home/pazfernando/projects/markdown-preview/node_modules/playwright-core/index.js';
const { chromium } = pw;
import { createServer } from 'http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'fs';
import { join, extname } from 'path';
const ROOT = '/home/pazfernando/projects/markdown-preview/docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r10/build-dist-test';
const PORT = 4712;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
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
const out = {};
const server = createServer((req, res) => {
  let path = join(ROOT, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
  if (!existsSync(path) || statSync(path).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': MIME[extname(path)] ?? 'application/octet-stream' });
  res.end(readFileSync(path));
});
server.listen(PORT, '127.0.0.1', async () => {
  const browser = await chromium.launch({ executablePath: '/home/pazfernando/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome' });
  const page = await (await browser.newContext({ viewport: { width: 375, height: 812 } })).newPage();
  await page.goto(`http://127.0.0.1:${PORT}/`);
  await page.waitForFunction(() => Boolean(window.__mdpTest), null, { timeout: 15000 });
  for (const [name, hostile] of Object.entries(HOSTILE_SETS)) {
    await page.evaluate((payload) => {
      window.__mdpTest.reset();
      window.__mdpTest.hooks.substituteParserOutput = payload;
      const editor = document.getElementById('editor');
      editor.value = 'trigger';
      editor.dispatchEvent(new Event('input', { bubbles: true }));
    }, hostile);
    const rev = await page.evaluate(() => window.__mdpTest.state().revision);
    await page.waitForFunction((r) => window.__mdpTest.events.some((e) => e.revision === r && (e.type === 'validated' || e.type === 'render-error')), rev, { timeout: 10000 });
    out[name] = await page.evaluate(() => ({
      html: document.getElementById('preview').innerHTML.slice(0, 400),
      children: document.getElementById('preview').childNodes.length,
      sentinel: window.__mdpSentinel === 1,
      error: document.getElementById('error').hidden === false ? document.getElementById('error-message').textContent : null,
      renderErr: window.__mdpTest.events.some((e) => e.type === 'render-error'),
      baseURI: document.baseURI,
    }));
  }
  await browser.close();
  server.close();
  writeFileSync('/home/pazfernando/projects/markdown-preview/docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r10/fragments-probe.json', JSON.stringify(out, null, 2));
  console.log('DONE');
  process.exit(0);
});
