/**
 * Top-level Markdown block splitting for the large-document render path.
 *
 * The approved v1 baseline has simple block semantics: a blank line ends a
 * paragraph, a simple list or a simple block quote (FR-10/FR-12/FR-13). Fenced
 * code is the one construct whose blank lines are content, so fence state is
 * tracked while splitting. Splitting here never decides safety: every block
 * still goes through the approved parser and sanitiser before it can reach the
 * DOM.
 */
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
      flush()
    } else {
      current += line
    }

    position = end
  }

  flush()
  return blocks
}
