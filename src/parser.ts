import MarkdownIt from 'markdown-it'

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

export { parser }
