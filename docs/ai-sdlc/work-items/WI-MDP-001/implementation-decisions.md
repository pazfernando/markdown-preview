# WI-MDP-001 — implementation decisions

Recorded by the implementation role on 2026-11-27 for the approved v1 scope.
Requirements revision 3 SHA-256 `0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f`;
design assumptions SHA-256 `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7`;
architecture HD-MDP-02. This file is an implementation record, not QA or security acceptance.

**Correction r4 (2026-11-27):** the corrective target is requirements revision 4, SHA-256 `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde`, independently reviewed PASS in `requirements-review-r4.md` SHA-256 `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d`. The r3 reference above is the historical baseline for this record.

## Runtime and build

| Choice | Version | Licence | Why |
| :-- | :-- | :-- | :-- |
| TypeScript | 7.0.2 | Apache-2.0 | Approved language (HD-MDP-02). Strict mode, no emit; Vite performs the transpile. |
| Vite | 8.4.0 | MIT | Approved bundler. Produces a static `dist/` with hashed, same-origin assets and no CDN references. `modulePreload.polyfill` is disabled so the built HTML has no inline script. |
| Hand-written CSS (`public/styles.css`) | n/a | n/a | No CSS framework (approved design: no UI framework). Loaded as an external stylesheet so `style-src 'self'` needs no inline-style exemption. |
| UI framework | none | n/a | HD-MDP-02 explicitly excludes a framework. The DOM layer is plain TypeScript. |

## Markdown parser

| Choice | Version | Licence | Why |
| :-- | :-- | :-- | :-- |
| `markdown-it` | 15.0.3 | MIT | Maintained, widely used CommonMark implementation. The `commonmark` preset gives the named v1 features without GFM tables/strikethrough, which HD-MDP-04 excluded. `html: false` makes raw HTML literal text at the parser boundary (SEC-02), before sanitisation. The `image` renderer rule is overridden to emit the escaped alternative text in a `<span>`, so an `img` element (and therefore a request) is never produced (FR-15). |

No CommonMark conformance claim is made; the parser is configured to the finite v1 feature list and the owner's exclusions.

## Sanitiser

| Choice | Version | Licence | Why |
| :-- | :-- | :-- | :-- |
| `dompurify` | 3.5.0 | MPL-2.0 OR Apache-2.0 | Mature, actively maintained DOM sanitiser with an explicit element/attribute allowlist. It is applied after parsing and before any live insertion on every path (SEC-05). A hook normalises link destinations after character-reference decoding (SEC-04). `RETURN_DOM_FRAGMENT` avoids serialising the sanitised result back to HTML and reparsing it, which removed a measurable double parse on large documents. |

Allowlist: `p h1 h2 h3 h4 h5 h6 em strong ul ol li blockquote pre code a hr br span`.
Attributes: `href rel referrerpolicy`, and only `href`/`rel`/`referrerpolicy` on `a`.
Denied explicitly: `script style iframe object embed form input button base meta link svg math template id name style src srcset action formaction target ping` and all `on*` attributes.
Link policy: absolute `http:`/`https:` and same-document `#fragment` only, checked on the decoded value after stripping whitespace/control characters.

Post-insertion validation re-checks the live subtree against the same allowlist and clears it in full if anything is found (SEC-08), never leaving it hidden.

## Test tooling

| Choice | Version | Licence | Why |
| :-- | :-- | :-- | :-- |
| `vitest` | 5.1.2 | MIT | Fast unit runner with native TypeScript/ESM support in the Vite build. |
| `jsdom` | 31.0.1 | MIT | DOM environment for renderer, sanitiser, file-loader and app-state unit tests. |
| `@playwright/test` | 1.65.1 | Apache-2.0 | Real Chromium for the mobile viewport path, layout assertions at 320/375/768/1280, 44×44 hit-area measurement, contrast measurement, CSP enforcement, network monitoring, and CDP 4× CPU throttling for the NF-05 profile. Browsers are installed locally; no CDN or remote service is used at runtime or test time. |

Chromium used for the recorded run: `Chrome Headless Shell 159.0.8154.6` (Playwright `chromium-headless-shell v1255`).

## Security and delivery structure

- Content Security Policy is a `<meta http-equiv>` in `index.html` because the product has no server component to set a response header. It is `default-src 'none'`, `script-src 'self'`, `style-src 'self'`, `img-src 'none'`, `connect-src 'none'`, `form-action 'none'`, `base-uri 'none'`, with the other fetch directives also disabled. There is no `unsafe-inline` or `unsafe-eval`.
- No inline event handlers and no inline `style` attributes are emitted or accepted.
- There is no `fetch`, XHR, WebSocket, beacon, storage or cookie API in `src/`; the built bundle contains no such calls. Dev-server HMR is disabled so the CSP's `connect-src 'none'` is true in development too.
- The instrumented acceptance seam is compiled only when `VITE_TEST_HOOKS=true` (the `build:test` script). The ordinary `dist/` contains no `__mdpTest` bridge; a static test asserts that.

## Large-document render path (correction r4)

- The input handler schedules render work in a microtask rather than a timer, so a large textarea's deferred layout cannot delay the measured input-to-preview window. Synchronous input bursts are still coalesced.
- `src/blocks.ts` splits Markdown at top-level blank lines, with fence state tracked so blank lines inside fenced code stay content. The split follows the v1 simple-block assumptions: a blank line ends a paragraph, simple list or simple block quote.
- When a document has at least 16 blocks and at least half of them repeat, each distinct block is parsed, sanitised and validated once; later occurrences are deep clones of the already-validated fragment. The cache holds at most 256 fragments, each at most 16 KiB of source, and cached fragments are never inserted or mutated.
- A document whose blocks are mostly unique keeps the whole-document parse/sanitise path. That path is correct but does not meet the 500 ms target at 1 MiB (measured below), and is reported as a limitation rather than hidden.
- `insertAndValidate` skips its second full pre-insertion walk only for fragments that `renderToSanitizedFragment` already validated (tracked in a `WeakSet`). Strings and every other fragment are still validated. Post-insertion validation and clearing are unchanged.

## Known limitations recorded by the implementation

- **NF-05 / FR-03 performance: corrected for the specified repeated-block fixtures.** The prior run measured 1 KiB passing, 100 KiB max 778 ms and 1 MiB median 4,910 ms with a render error; that historical failure is retained here. The correction run on 2026-11-27 measured 1 KiB max 33.5 ms, 100 KiB max 68.2 ms and 1 MiB max 452.8 ms, all `validated`. MDP-02 measured 426.2 ms with the editor at 1,048,576 characters and 13,274 rendered paragraphs. **Remaining limitation:** a 1 MiB document whose blocks are mostly unique keeps the whole-document path and measured 4,046 ms with `render-error` under the same profile; that path is not claimed to meet 500 ms.
- **Inline prose links: corrected.** The prior 22 px measurement is retained as history. Inline links now have a 44 × 44 CSS px hit area; the browser test measures both a normal link and a one-character link at 375 px and re-checks page overflow at 320 px.
- **200% zoom is emulated** by halving the CSS viewport (160/188/384/640 px). Playwright cannot set the browser's own zoom level.
- **Native file-picker cancellation cannot be automated headlessly.** The no-op behaviour is covered by a simulated no-file `change` event and by unit tests; the real dialog path is unverified.
- **Screen-reader output was not verified with a real screen reader.** Accessible names, roles and live regions are asserted through Playwright's accessibility-aware locators only.
- **Meta CSP** cannot express `frame-ancestors` and applies from the point the meta tag is parsed; a future hosting layer should also send the policy as an HTTP header.
- **Performance tests deliberately fail** where the approved target is missed; a failing suite is evidence, not an authorisation to lower the target.

## Reproduction

```text
npm install
npm run typecheck
npm run test:unit          # Vitest + jsdom
npm run test:e2e           # builds dist and dist-test, runs Playwright Chromium
npm run build              # ordinary build, dist/ (no test hooks)
npm run build:test         # dist-test/ with VITE_TEST_HOOKS=true
```
