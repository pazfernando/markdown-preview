import MarkdownIt from 'markdown-it'
import { mayDefineReference } from './blocks'

/**
 * Markdown parser.
 *
 * The `commonmark` preset is used because the approved v1 baseline is the
 * CommonMark feature set minus raw HTML and minus the extensions the owner did
 * not name (tables, strikethrough, task lists). Raw HTML is disabled at the
 * parser level (SEC-02, HD-MDP-01): source HTML becomes escaped literal text
 * before the sanitiser ever sees it.
 */
const parser = new MarkdownIt('commonmark', {
  html: false,
  linkify: false,
  typographer: false,
  breaks: false,
})

/**
 * FR-15 / HD-MDP-04: images are shown as their alternative text and never
 * fetched. Emitting a span containing the escaped alt text means no `img`
 * element (and therefore no request) is ever produced, even before
 * sanitisation removes it.
 */
parser.renderer.rules.image = (tokens, idx) => {
  const alt = tokens[idx].content ?? ''
  return `<span>${parser.utils.escapeHtml(alt)}</span>`
}

export function parseMarkdown(source: string): string {
  return parser.render(source)
}

/**
 * Link reference definitions are document-scoped: `[x][ref]` resolves even
 * when `[ref]: …` appears in a different blank-line-separated block. The
 * block-memoised path renders blocks independently, so it must receive the
 * document's definitions explicitly. Blocks that cannot begin with a
 * definition are skipped, so ordinary documents pay a single regular
 * expression per block and never an extra parse.
 */
export interface ReferenceDefinition {
  href: string
  title: string
}

export interface RenderEnvironment {
  references?: Record<string, ReferenceDefinition>
  [key: string | symbol]: unknown
}

export function collectReferenceDefinitions(
  blocks: readonly string[],
): Record<string, ReferenceDefinition> | null {
  let references: Record<string, ReferenceDefinition> | null = null

  for (const block of blocks) {
    if (!mayDefineReference(block)) continue
    const env: RenderEnvironment = {}
    parser.parse(block, env)
    const found = env.references
    if (found === undefined) continue
    references ??= {}
    for (const [label, definition] of Object.entries(found)) {
      // CommonMark: the first definition of a label wins, in document order.
      if (!Object.prototype.hasOwnProperty.call(references, label)) {
        references[label] = definition
      }
    }
  }

  return references
}

/** Stable key for the definitions a memoised block render depends on. */
export function referencesSignature(
  references: Record<string, ReferenceDefinition> | null,
): string {
  if (references === null) return ''
  const parts: string[] = []
  for (const [label, definition] of Object.entries(references)) {
    parts.push(`${label}\u0001${definition.href}\u0001${definition.title}`)
  }
  return parts.join('\u0002')
}

export function renderMarkdown(source: string, env: RenderEnvironment): string {
  return parser.render(source, env)
}

export { parser }
