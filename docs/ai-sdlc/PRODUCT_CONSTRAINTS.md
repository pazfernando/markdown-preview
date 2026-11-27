# Product constraints — markdown-preview

Binding limits for this product. These are prohibitions, not preferences: a change here needs the Human Product Lead.

## Data safety

- Content the user types or opens never leaves the device. No upload endpoint, no request carrying document text, no analytics payload derived from content.
- No real personal data is needed to exercise this product; examples and fixtures must be synthetic.
- No secrets, tokens or credentials belong in this folder, in fixtures or in the page.

## Prohibited external targets

- No third-party script, stylesheet, font or CDN at runtime; dependencies are vendored with the build.
- No remote logging, telemetry, crash reporting or A/B service.
- No authentication provider and no account system.
- No hosting, domain, TLS or publication action unless separately authorized in writing.

## Rendering boundaries

- Rendered Markdown is untrusted input reaching the DOM. Script execution, event-handler attributes and dangerous URL schemes must not survive rendering, both for typed text and for loaded files.
- The page must not need `unsafe-inline` in its Content Security Policy; a design that requires it is not acceptable.
- A rendering library is an implementation choice; the guarantee is the product's, and it must hold even if the parser behaves unexpectedly.

## Scope boundaries

- No backend service, no database, no server-side rendering in v1.
- No sharing, collaboration, accounts, comments or version history.
