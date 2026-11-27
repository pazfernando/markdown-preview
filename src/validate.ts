import { ALLOWED_ATTRIBUTES, ALLOWED_TAGS, isSafeHref } from './sanitize'

const HTML_NS = 'http://www.w3.org/1999/xhtml'
const tagSet = new Set(ALLOWED_TAGS)
const attributeSet = new Set(ALLOWED_ATTRIBUTES)

const ATTRIBUTES_FOR_TAG: Record<string, ReadonlySet<string>> = {
  a: new Set(['href', 'rel', 'referrerpolicy']),
}
const NO_ATTRIBUTES: ReadonlySet<string> = new Set()

function attributesFor(tag: string): ReadonlySet<string> {
  return ATTRIBUTES_FOR_TAG[tag] ?? NO_ATTRIBUTES
}

/**
 * SEC-08 post-insertion validator. Returns a list of violations found in the
 * rendered subtree. An empty list means the subtree satisfies the allowlist.
 *
 * This is deliberately independent of the sanitiser: it re-checks the DOM after
 * browser normalisation rather than trusting that DOMPurify removed everything.
 */
export function findViolations(root: ParentNode): string[] {
  const problems: string[] = []
  if (!('querySelectorAll' in root)) return problems

  const elements = root.querySelectorAll('*')
  for (const element of elements) {
    // HTML localName is already lower-case; avoid a per-node string allocation
    // on the large-document path.
    const tag = element.localName

    if (element.namespaceURI !== HTML_NS) {
      problems.push(`foreign element <${tag}>`)
      continue
    }
    if (!tagSet.has(tag)) {
      problems.push(`disallowed element <${tag}>`)
      continue
    }
    // Most rendered elements carry no attributes at all. Avoid touching the
    // live NamedNodeMap unless there is something to inspect (SEC-08).
    if (!element.hasAttributes()) continue

    const allowed = attributesFor(tag)
    for (const attribute of element.attributes) {
      const name = attribute.name.toLowerCase()
      if (!attributeSet.has(name) || !allowed.has(name)) {
        problems.push(`disallowed attribute ${name} on <${tag}>`)
        continue
      }
      if (name === 'href' && isSafeHref(attribute.value) === null) {
        problems.push(`unsafe href on <${tag}>`)
      }
    }
  }

  return problems
}
