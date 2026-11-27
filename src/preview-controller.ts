import { findViolations } from './validate'
import { sanitizeToFragment } from './sanitize'
import { parseMarkdown } from './parser'

export interface RenderHooks {
  forceParseThrow?: boolean
  forceSanitizeThrow?: boolean
  forceSanitizeInvalid?: boolean
  substituteParserOutput?: string | null
}

export interface InsertHooks {
  forcePostInsertionViolation?: boolean
}

export interface RenderOutcome {
  violations: string[]
}

/**
 * Parse, sanitise and validate a source string without touching the live DOM.
 *
 * SEC-05: the sanitiser runs on the parser output before anything is inserted.
 * DOMPurify returns a DocumentFragment, so the sanitised result is never
 * serialised back to HTML and reparsed on the normal path. The pre-insertion
 * validation runs against that detached fragment.
 */
export function renderToSanitizedFragment(source: string, hooks: RenderHooks = {}): DocumentFragment {
  let raw: string
  if (hooks.forceParseThrow) {
    throw new Error('forced parse failure')
  }
  if (hooks.substituteParserOutput !== undefined && hooks.substituteParserOutput !== null) {
    raw = hooks.substituteParserOutput
  } else {
    raw = parseMarkdown(source)
  }

  if (hooks.forceSanitizeThrow) {
    throw new Error('forced sanitisation failure')
  }

  const fragment = hooks.forceSanitizeInvalid
    ? (null as unknown as DocumentFragment)
    : sanitizeToFragment(raw)
  if (fragment === null || typeof fragment !== 'object' || !('querySelectorAll' in fragment)) {
    throw new Error('sanitiser returned an invalid result')
  }

  const violations = findViolations(fragment)
  if (violations.length > 0) {
    throw new Error(`pre-insertion violation: ${violations.join('; ')}`)
  }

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
  let fragment: DocumentFragment
  if (typeof content === 'string') {
    const staging = document.createElement('div')
    staging.innerHTML = content
    fragment = document.createDocumentFragment()
    fragment.append(...Array.from(staging.childNodes))
  } else {
    fragment = content
  }

  const preInsertion = findViolations(fragment)
  if (preInsertion.length > 0) {
    return { violations: preInsertion }
  }

  target.replaceChildren(...Array.from(fragment.childNodes))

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
