/**
 * Top-level Markdown block splitting for the large-document render path.
 *
 * Splitting is only used to decide which parts of a document can be parsed,
 * sanitised and reused independently. It must never change what the document
 * means: the joined blocks are still fed through the approved parser and
 * sanitiser, and the regression suite compares the per-block result with a
 * whole-document parse.
 *
 * Two constructs can span a blank line in CommonMark and therefore cannot be
 * split naively:
 *
 * - Link reference definitions are document-scoped. They are collected across
 *   the whole document before any block is rendered (see parser.ts), so a
 *   reference defined in one block still resolves in another.
 * - A list is one list even when blank lines separate its items (a "loose"
 *   list) or when an item has more than one paragraph. The splitter keeps such
 *   runs together instead of turning every blank line into a new list.
 *
 * Fenced code is the one construct whose blank lines are content, so fence
 * state is tracked while splitting.
 */

interface ListMarker {
  key: string
}

const LIST_ITEM = /^ {0,3}(?:([-+*])|(\d{1,9})([.)]))(?:[ \t]+|$)/
const DEFINITION_CANDIDATE = /^ {0,3}\[/

function listMarkerOf(line: string): ListMarker | null {
  const match = LIST_ITEM.exec(line)
  if (match === null) return null
  // All unordered markers belong to the same list; ordered items only join a
  // list that uses the same delimiter (`1.` versus `1)`).
  return match[1] !== undefined ? { key: 'ul' } : { key: `ol${match[3]}` }
}

function firstNonBlankLine(text: string): string | null {
  for (const line of text.split('\n')) {
    if (line.trim() !== '') return line
  }
  return null
}

function lastNonBlankLine(text: string): string | null {
  const lines = text.split('\n')
  for (let index = lines.length - 1; index >= 0; index -= 1) {
    if (lines[index].trim() !== '') return lines[index]
  }
  return null
}

function indentWidth(line: string): number {
  let width = 0
  for (const character of line) {
    if (character === ' ') width += 1
    else if (character === '\t') width += 4
    else break
  }
  return width
}

/**
 * True when a blank line does not end a (possibly loose) list. A following
 * list item of the same family continues the list; an indented line continues
 * the current item.
 */
function blankLineContinuesList(current: string, nextLine: string): boolean {
  if (current === '') return false

  const first = firstNonBlankLine(current)
  const last = lastNonBlankLine(current)
  const currentMarker =
    (first === null ? null : listMarkerOf(first)) ??
    (last === null ? null : listMarkerOf(last))
  if (currentMarker === null) return false

  const nextMarker = listMarkerOf(nextLine)
  if (nextMarker !== null) return nextMarker.key === currentMarker.key
  return indentWidth(nextLine) >= 2
}

/** True when the block may begin with a link reference definition. */
export function mayDefineReference(block: string): boolean {
  return DEFINITION_CANDIDATE.test(block)
}

export function splitMarkdownBlocks(source: string): string[] {
  const blocks: string[] = []
  let current = ''
  let inFence = false
  let fenceMarker = ''
  let position = 0

  const flush = (): void => {
    if (current !== '') {
      blocks.push(current)
      current = ''
    }
  }

  while (position < source.length) {
    const newline = source.indexOf('\n', position)
    const end = newline === -1 ? source.length : newline + 1
    const line = source.slice(position, end)
    const trimmed = line.trim()

    if (inFence) {
      current += line
      if (
        trimmed.startsWith(fenceMarker) &&
        trimmed.slice(fenceMarker.length).trim() === ''
      ) {
        inFence = false
        flush()
      }
      position = end
      continue
    }

    const openingFence = /^(`{3,}|~{3,})/.exec(trimmed)
    if (openingFence !== null) {
      flush()
      current += line
      inFence = true
      fenceMarker = openingFence[1]
    } else if (trimmed === '') {
      // Look ahead: a blank line only ends the block when the next content
      // line does not continue a list that is already open.
      let lookahead = end
      let nextLine: string | null = null
      while (lookahead < source.length) {
        const nextNewline = source.indexOf('\n', lookahead)
        const nextEnd = nextNewline === -1 ? source.length : nextNewline + 1
        const candidate = source.slice(lookahead, nextEnd)
        if (candidate.trim() !== '') {
          nextLine = candidate
          break
        }
        lookahead = nextEnd
      }

      if (nextLine !== null && blankLineContinuesList(current, nextLine)) {
        current += line
      } else {
        flush()
      }
    } else {
      current += line
    }

    position = end
  }

  flush()
  return blocks
}
