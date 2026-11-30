# QA r9 — requirement-to-check matrix (derived before reading implementation assertions)

Derived from `requirements.md` r8 (SHA-256 `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245`)
and the approved owner decisions (HD-MDP-01/04/11/12/13). Expected outcomes below are stated from the
requirement text only, before inspecting `tests/**` assertions. The implementation's own tests are not
the oracle; they are executed as an additional regression signal, and every mandatory criterion also
has an independent QA probe (spec or measurement) in `evidence/qa-r9/specs/`.

Profile for every timing check: current stable Chromium, clean profile, 375 × 812 CSS px, 4× CPU
throttling, assets already loaded, single observation per measurement plus repeats. Budgets: preview
**2,000 ms** (FR-03), input-to-editor display **500 ms** (NF-05/HD-MDP-12), file processing **1,000 ms**
(MDP-03), fail-closed **2,000 ms** measured render-start → failure (FR-20/SEC-06/08). Ceiling
**262,144 raw bytes inclusive**, 262,145 rejected.

| ID | Expected outcome (from requirement) | Independent check | Verdict rule |
| --- | --- | --- | --- |
| FR-01 | Plain-text editor accepts typing, deletion, paste | probe: keyboard type, delete, trusted paste | any failure = FAIL |
| FR-02 | Preview updates on input with no submit | probe: type `# Title`, observe preview without submit | failure = FAIL |
| FR-03 | Latest preview matches within 2,000 ms after last input; no older result overwrites newer | timing probe, repeated + unique 256 KiB, typing + paste; stale-render probe | any >2,000 ms or stale overwrite = FAIL |
| FR-04 | 256 KiB paste not truncated; editor usable while preview pending; render failure keeps text + Retry | length/equality probe + failure probe | truncation or lost text = FAIL |
| FR-05 | Local `.md` selection loads and updates preview | file picker probe | failure = FAIL |
| FR-06 | Case-insensitive `.md`; other suffix rejected with "Choose a .md file."; content unchanged | `.txt` probe, `notes.MD` probe | failure = FAIL |
| FR-07 | Strict UTF-8, strip one BOM; invalid UTF-8 message; current document preserved | C3 28 probe, BOM probe | failure = FAIL |
| FR-08 | Atomic replacement, no confirmation; cancel/read failure/rejection replace nothing | held-read/cancel probes | failure = FAIL |
| FR-09 | `## Title` → level-2 heading "Title" | semantic probe | failure = FAIL |
| FR-10 | Paragraphs; single newline = space | semantic probe | failure = FAIL |
| FR-11 | `*x*` emphasis, `**x**` strong, delimiters hidden | semantic probe | failure = FAIL |
| FR-12 | `- ` unordered, `1. ` ordered in source order | semantic probe | failure = FAIL |
| FR-13 | `> ` block quote | semantic probe | failure = FAIL |
| FR-14 | Inline/fenced code literal; fenced preserves spaces/newlines; no HTML interpretation. Thematic separator remains DESIGN ASSUMPTION | semantic probe | named features failure = FAIL; separator reported as assumption |
| FR-15 | Links named/destination; image rendered as alt text, no download | semantic + request monitor | download request = FAIL |
| FR-16 | Empty editor/file → no document nodes + "Nothing to preview" outside document | empty probe | failure = FAIL |
| FR-17 | Malformed/unmatched syntax readable literal, no crash | unmatched backtick probe | crash = FAIL |
| FR-18 | 262,144 inclusive accepted; 262,145 rejected with "File too large. Maximum: 256 KiB."; document preserved | byte-boundary probe incl. multibyte and BOM | any boundary error = FAIL |
| FR-19 | Read failure message, document retained, re-selection allowed | injected read failure | failure = FAIL |
| FR-20 | Failure/violation/timeout → stop showing current, message + Retry; violation cleared immediately (not hidden); editor kept | fail-closed probes on separate render-start clock; post-insertion violation probe | message later than 2,000 ms from render start = FAIL (literal criterion) |
| FR-21 | Picker cancel = no-op, no error, no stale indicator | cancel probe | failure = FAIL |
| FR-22 | Only latest input wins; load disables editing/selection; retry uses current text | stale/render-window probe | failure = FAIL |
| SEC-01 | No attacker-controlled script execution | sentinel probe (typed, pasted, file) | sentinel >0 = FAIL |
| SEC-02 | Raw HTML shown as escaped literal text | typed/file `<script>`, `<img onerror>` | active element = FAIL |
| SEC-03 | Explicit allowlist; script/embeds/handlers/styles/SVG/MathML/base/meta-refresh/clobbering id-name removed pre-DOM | hostile parser-output substitution probe | active construct = FAIL |
| SEC-04 | Only absolute http(s) + fragment actionable; obfuscated dangerous schemes neutralised, text preserved | javascript/mixed-case/entity link probe | actionable dangerous href = FAIL |
| SEC-05 | Sanitisation boundary after parse, before active DOM on every path; no live-then-sanitise | instrumented insertion observation (substitution to throw/invalid) | unsanitised insertion observed = FAIL |
| SEC-06 | Throw/timeout/invalid/violation → fail closed; clear immediately, never retain hidden | forced throw/invalid/violation probes + DOM inspection | retained output = FAIL |
| SEC-07 | No automatic resource requests/navigation/form submit/control change | request monitor + control state | any document-initiated request = FAIL |
| SEC-08 | Post-insertion validation; sentinel zero; detected violation clears subtree | forced post-insertion violation probe | retained subtree = FAIL |
| NF-01 | Mobile-first; desktop superset | layout probe 320/375/768/1280 | unreachable control = FAIL |
| NF-02 | 320/375/768/1280 + 200 % zoom reachable, no page horizontal overflow/overlap | layout/overflow probe | overflow/overlap = FAIL |
| NF-03 | ≥44×44 hit areas incl. Retry; visible focus; keyboard order; no trap | hit-area/focus/Tab probe | small target or trap = FAIL |
| NF-04 | Distinct names; semantic output; one announcement per completion/error; contrast 4.5:1 / 3:1 indicators | a11y probe (names, roles, live regions, contrast computed) | missing name/duplicate announcement/contrast miss = FAIL |
| NF-05 | 20 edits at 1 KiB/100 KiB/256 KiB repeated + mostly-unique, typing and paste; preview ≤2,000 ms; display ≤500 ms; file ≤1 s | timing probes with recorded environment | any miss = FAIL |
| NF-06 | No document text/bytes/filename/derived content leaves device; canary never requested | canary + request monitor | canary request = FAIL |
| NF-07 | Memory-only draft; reload empty; no storage | reload probe + storage inspection | persisted draft = FAIL |
| NF-08 | No offline guarantee; open page keeps text/editing/preview/file local | offline open-page probe | loss/failed local action = FAIL |
| DEC-01 | No draft persistence | same as NF-07 | mismatch = FAIL |
| DEC-02 | Raw HTML escaped literal | SEC-02 probe | mismatch = FAIL |
| DEC-03 | 256 KiB ceiling + exact message | FR-18 probe | mismatch = FAIL |
| DEC-04 | No export/download control | DOM inspection | export control present = FAIL |
| DEC-05 | No offline guarantee wording | DOM inspection | "offline available" claim = FAIL |
| DEC-06 | Guaranteed feature list only; no CommonMark claim | semantics probe | claimed unsupported syntax = note only |

Mandatory-for-PASS set: every row above, except FR-14's thematic separator (labelled DESIGN
ASSUMPTION), whose absence is recorded as an assumption gap rather than a violation. A mandatory
check that cannot be executed is BLOCKED; an executed violation is FAIL. Missing coverage is never
reported as passed. Expected-failure annotations in the developer suite are not evidence of compliance
and are re-judged independently.

Separate-clock rule: preview acceptance uses input-event → `validated`; fail-closed acceptance uses
`render-start` → `render-error`. The two are never substituted for each other. The synchronous
2,100 ms blocked-thread seam is judged literally against 2,000 ms from render start; enforcement
(clear + message + Retry + recovery) is judged separately.
