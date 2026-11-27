import DOMPurify from 'dompurify'

/**
 * Elements that may survive rendering. This is the allowlist required by
 * SEC-03. Everything else is removed, including script, iframe, object,
 * embed, form controls, base, meta, link, style, template, SVG and MathML.
 */
export const ALLOWED_TAGS: readonly string[] = [
  'p',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'em',
  'strong',
  'ul',
  'ol',
  'li',
  'blockquote',
  'pre',
  'code',
  'a',
  'hr',
  'br',
  'span',
]

/** Attributes that may survive. `id`, `name`, `style` and `on*` never may. */
export const ALLOWED_ATTRIBUTES: readonly string[] = ['href', 'rel', 'referrerpolicy']

const CONTROL_AND_SPACE =
  /[\u0000-\u0020\u007f-\u009f\u00a0\u1680\u2000-\u200f\u2028\u2029\u202f\u205f\u3000\ufeff]/g

/**
 * SEC-04: only absolute http/https destinations and same-document fragments
 * survive. The check runs on the decoded attribute value (the browser and
 * DOMPurify have already decoded character references), after removing all
 * whitespace and control characters that could obfuscate a scheme.
 *
 * Large documents repeat the same target many times. A bounded memo keeps the
 * repeated `URL` parse out of the render path; the cap prevents untrusted
 * input from growing the cache without limit. The function stays pure: the
 * same input always yields the same result.
 */
const SAFE_HREF_CACHE_LIMIT = 512
const safeHrefCache = new Map<string, string | null>()

function computeSafeHref(raw: string): string | null {
  const value = raw.trim()
  if (value === '') return null
  if (value.startsWith('#')) return value

  const compact = value.replace(CONTROL_AND_SPACE, '')
  const match = /^([a-z][a-z0-9+.-]*):/i.exec(compact)
  if (match === null) return null

  const scheme = match[1].toLowerCase()
  if (scheme !== 'http' && scheme !== 'https') return null

  try {
    const url = new URL(value)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    return url.href
  } catch {
    return null
  }
}

export function isSafeHref(raw: string): string | null {
  if (safeHrefCache.has(raw)) {
    return safeHrefCache.get(raw) ?? null
  }
  const result = computeSafeHref(raw)
  if (safeHrefCache.size >= SAFE_HREF_CACHE_LIMIT) {
    safeHrefCache.clear()
  }
  safeHrefCache.set(raw, result)
  return result
}

DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (!(node instanceof Element)) return

  if (node.tagName === 'A') {
    const href = node.getAttribute('href')
    const safe = href === null ? null : isSafeHref(href)
    if (safe === null) {
      node.removeAttribute('href')
    } else {
      node.setAttribute('href', safe)
    }
    // NF-06: an activated external link must not carry a document-derived
    // referrer or open an opener window.
    if (node.getAttribute('rel') !== 'noopener noreferrer') {
      node.setAttribute('rel', 'noopener noreferrer')
    }
    if (node.getAttribute('referrerpolicy') !== 'no-referrer') {
      node.setAttribute('referrerpolicy', 'no-referrer')
    }
    if (node.hasAttribute('target')) node.removeAttribute('target')
  } else if (node.hasAttributes()) {
    // Only anchors may carry these attributes. Skipping elements with no
    // attributes keeps the per-node hook cheap on large documents.
    if (node.hasAttribute('href')) node.removeAttribute('href')
    if (node.hasAttribute('rel')) node.removeAttribute('rel')
    if (node.hasAttribute('referrerpolicy')) node.removeAttribute('referrerpolicy')
  }
})

export function sanitizeToFragment(dirty: string): DocumentFragment {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: [...ALLOWED_TAGS],
    ALLOWED_ATTR: [...ALLOWED_ATTRIBUTES],
    ALLOW_ARIA_ATTR: false,
    ALLOW_DATA_ATTR: false,
    ALLOW_UNKNOWN_PROTOCOLS: false,
    ALLOW_SELF_CLOSE_IN_ATTR: false,
    FORBID_TAGS: [
      'script',
      'style',
      'iframe',
      'frame',
      'frameset',
      'object',
      'embed',
      'applet',
      'form',
      'input',
      'button',
      'select',
      'textarea',
      'base',
      'meta',
      'link',
      'svg',
      'math',
      'template',
      'noscript',
      'title',
      'head',
      'body',
      'html',
    ],
    FORBID_ATTR: ['id', 'name', 'style', 'src', 'srcset', 'action', 'formaction', 'target', 'ping'],
    KEEP_CONTENT: true,
    RETURN_DOM_FRAGMENT: true,
    RETURN_TRUSTED_TYPE: false,
    SANITIZE_DOM: true,
  }) as unknown as DocumentFragment
}
