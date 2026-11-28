# markdown-preview

Local, client-side Markdown editor with a safe live preview. No account, no
server, no upload: the document stays in page memory.

## Run

```sh
npm install
npm run dev        # Vite dev server (HMR disabled: the CSP forbids sockets)
npm run build      # static build in dist/
npm run preview -- --outDir dist
```

## Test

```sh
npm run typecheck
npm run test:unit  # Vitest + jsdom
npm run test:e2e   # builds dist/ and dist-test/, then Playwright Chromium
```

The browser suite requires the Chromium build installed by
`npx playwright install chromium`. Tests run against a local static preview;
no network access is used by the application or by the tests except the local
preview server.

## Behaviour

- Editing and preview update without a submit action; the preview is debounced
  by one task turn and never commits an older result over a newer one.
- Performance targets under the mandated profile (375 × 812, 4× CPU): preview
  2,000 ms (success), input-to-editor display 500 ms, local file processing
  1 s, and a fail-closed failure state within 5 s (HD-MDP-16). The success and
  failure budgets are separate clocks that are never substituted: a successful
  preview must meet the 2,000 ms success deadline, and a failed or
  never-completing render must surface the failure state within 5,000 ms from
  render start. The longer failure budget is not a grace interval — a result
  completing after 2,000 ms is cleared rather than displayed — and no
  success-side watchdog fires inside the success budget, so a render released
  at about 1,995 ms is accepted. A synchronous insertion that blocks the page
  thread past 2,000 ms is rejected when control returns and its failure state
  surfaces inside the 5,000 ms failure budget.
- `.md` files are read locally with `File.arrayBuffer()`, decoded as strict
  UTF-8 (one leading BOM stripped), capped at 256 KiB inclusive (262,144
  bytes).
- Rendering order: Markdown parser (`html: false`) → DOMPurify allowlist →
  pre-insertion validation → live insertion → post-insertion validation. A
  violation clears the preview and shows the FR-20 message with Retry.
- Images render as alternative text and are never fetched. Raw HTML is shown
  as literal text. Links are limited to absolute http/https and same-page
  fragments.
- The CSP is strict (`default-src 'none'`, no `unsafe-inline`), the draft is
  memory-only, and the application makes no network request.

## Structure

| Path | Purpose |
| :-- | :-- |
| `src/app.ts` | DOM state machine, file loading, render scheduling, error/retry |
| `src/parser.ts` | markdown-it configuration and image-as-alt-text rule |
| `src/sanitize.ts` | DOMPurify allowlist, link normalisation |
| `src/validate.ts` | post-insertion allowlist validator |
| `src/preview-controller.ts` | parse → sanitise → validate → insert pipeline |
| `src/file-loader.ts` | suffix, 256 KiB ceiling, strict UTF-8 and BOM handling |
| `src/hooks.ts` | test-hook types shared with the test build |
| `src/test-hooks.ts` | `window.__mdpTest` bridge, only in the test build |
| `public/styles.css` | mobile-first layout, no framework, no external assets |
| `tests/unit` | renderer, XSS, file loader, app state |
| `tests/e2e` | Chromium: rendering, security, layout, resilience, performance |

Implementation and library rationale: `docs/ai-sdlc/work-items/WI-MDP-001/implementation-decisions.md`.
