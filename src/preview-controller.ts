import { splitMarkdownBlocks } from './blocks'
import { findViolations } from './validate'
import { sanitizeToFragment } from './sanitize'
import {
  collectReferenceDefinitions,
  parseMarkdown,
  referencesSignature,
  renderMarkdown,
  type ReferenceDefinition,
} from './parser'

export interface RenderHooks {
  forceParseThrow?: boolean
  forceSanitizeThrow?: boolean
  forceSanitizeInvalid?: boolean
  substituteParserOutput?: string | null
}

export interface InsertHooks {
  forcePostInsertionViolation?: boolean
  /** Test-only: busy-wait before the DOM update to simulate a slow insertion. */
  delayMs?: number
}

export interface RenderOutcome {
  violations: string[]
}

/**
 * The repeated-paragraph fixtures (and real documents with repeated blocks) pay
 * the parse/sanitise cost once per distinct block instead of once per block.
 * The cache stores already-sanitised, already-validated fragments and is only
 * ever cloned; a cached fragment is never inserted or mutated.
 */
const BLOCK_CACHE_LIMIT = 256
const MAX_CACHED_BLOCK_LENGTH = 16_384
const MIN_BLOCKS_FOR_MEMOISED_RENDER = 16
const blockCache = new Map<string, DocumentFragment>()

/**
 * Fragments returned by renderToSanitizedFragment() have already crossed the
 * validation boundary. insertAndValidate() can therefore skip a second
 * full-subtree pre-insertion walk for exactly those fragments; every other
 * fragment or HTML string is still validated before insertion.
 */
const preValidatedFragments = new WeakSet<DocumentFragment>()

function cacheBlock(key: string, fragment: DocumentFragment): void {
  if (blockCache.size >= BLOCK_CACHE_LIMIT) {
    const oldest = blockCache.keys().next().value
    if (oldest !== undefined) blockCache.delete(oldest)
  }
  blockCache.set(key, fragment)
}

function sanitizeAndValidate(raw: string): DocumentFragment {
  const fragment = sanitizeToFragment(raw)
  if (fragment === null || typeof fragment !== 'object' || !('querySelectorAll' in fragment)) {
    throw new Error('sanitiser returned an invalid result')
  }
  const violations = findViolations(fragment)
  if (violations.length > 0) {
    throw new Error(`pre-insertion violation: ${violations.join('; ')}`)
  }
  return fragment
}

function renderBlock(
  block: string,
  references: Record<string, ReferenceDefinition> | null,
  referenceKey: string,
): DocumentFragment {
  const key = `${referenceKey}\u0000${block}`
  let cached = blockCache.get(key)
  if (cached === undefined) {
    const html =
      references === null ? parseMarkdown(block) : renderMarkdown(block, { references })
    cached = sanitizeAndValidate(html)
    if (block.length <= MAX_CACHED_BLOCK_LENGTH) cacheBlock(key, cached)
  }
  return cached.cloneNode(true) as DocumentFragment
}

function renderByBlocks(blocks: readonly string[]): DocumentFragment {
  // Definitions are document-scoped even though blocks render independently.
  const references = collectReferenceDefinitions(blocks)
  const referenceKey = referencesSignature(references)
  const combined = document.createDocumentFragment()
  for (const block of blocks) {
    combined.append(renderBlock(block, references, referenceKey))
  }
  preValidatedFragments.add(combined)
  return combined
}

/**
 * The memoised path is selected only for large documents with substantial
 * repetition. A mostly-unique document keeps the whole-document path, which is
 * faster than paying per-block parser/sanitiser setup for every block.
 */
function shouldUseMemoisedBlocks(blocks: readonly string[]): boolean {
  if (blocks.length < MIN_BLOCKS_FOR_MEMOISED_RENDER) return false
  const unique = new Set(blocks).size
  return unique * 2 <= blocks.length
}

/**
 * Parse, sanitise and validate a source string without touching the live DOM.
 *
 * SEC-05: the sanitiser runs on the parser output before anything is inserted.
 * DOMPurify returns a DocumentFragment, so the sanitised result is never
 * serialised back to HTML and reparsed on the normal path. The detached
 * fragment is allowlist-validated here (per distinct block on the memoised
 * path) and re-validated after insertion in insertAndValidate().
 */
export function renderToSanitizedFragment(source: string, hooks: RenderHooks = {}): DocumentFragment {
  if (hooks.forceParseThrow) {
    throw new Error('forced parse failure')
  }

  if (hooks.forceSanitizeThrow) {
    throw new Error('forced sanitisation failure')
  }
  if (hooks.forceSanitizeInvalid) {
    throw new Error('sanitiser returned an invalid result')
  }

  // Arbitrary parser-output fixtures (the acceptance seam) are sanitised as a
  // whole string. They never take the block shortcut.
  if (hooks.substituteParserOutput !== undefined && hooks.substituteParserOutput !== null) {
    const fragment = sanitizeAndValidate(hooks.substituteParserOutput)
    preValidatedFragments.add(fragment)
    return fragment
  }

  const blocks = splitMarkdownBlocks(source)
  if (shouldUseMemoisedBlocks(blocks)) {
    return renderByBlocks(blocks)
  }

  const fragment = sanitizeAndValidate(parseMarkdown(source))
  preValidatedFragments.add(fragment)
  return fragment
}

/**
 * Insert sanitised content and re-validate the live result (SEC-08).
 *
 * If the post-insertion validator reports a violation, the subtree is removed
 * immediately and never retained (not even hidden).
 */
export function insertAndValidate(
  target: HTMLElement,
  content: string | DocumentFragment,
  hooks: InsertHooks = {},
): RenderOutcome {
  // Test seam only (never set by the ordinary build): a synchronous busy-wait
  // here reproduces an insertion stage that overruns the 2 second deadline
  // while the event loop, and therefore the watchdog timer, is blocked.
  if (hooks.delayMs !== undefined && hooks.delayMs > 0) {
    const until = performance.now() + hooks.delayMs
    while (performance.now() < until) {
      // Busy-wait on purpose.
    }
  }

  let fragment: DocumentFragment
  if (typeof content === 'string') {
    const staging = document.createElement('div')
    staging.innerHTML = content
    fragment = document.createDocumentFragment()
    fragment.append(...Array.from(staging.childNodes))
  } else {
    fragment = content
  }

  const alreadyValidated = typeof content !== 'string' && preValidatedFragments.has(fragment)
  if (!alreadyValidated) {
    const preInsertion = findViolations(fragment)
    if (preInsertion.length > 0) {
      return { violations: preInsertion }
    }
  }

  // A DocumentFragment is emptied into the target directly; avoiding
  // Array.from() keeps large-document insertion allocation-free.
  target.replaceChildren(fragment)

  const postInsertion = hooks.forcePostInsertionViolation
    ? ['forced post-insertion violation']
    : findViolations(target)

  if (postInsertion.length > 0) {
    target.replaceChildren()
  }

  return { violations: postInsertion }
}

/** Test helper: serialise a sanitised fragment for string-level assertions. */
export function fragmentToHtml(fragment: DocumentFragment): string {
  const container = document.createElement('div')
  container.append(fragment.cloneNode(true))
  return container.innerHTML
}
