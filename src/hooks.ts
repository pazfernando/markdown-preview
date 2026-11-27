/** Shared hook and event types. Safe to import from the ordinary build. */

export interface TestHooks {
  failRead: boolean
  holdRead: boolean
  forceParseThrow: boolean
  forceSanitizeThrow: boolean
  forceSanitizeInvalid: boolean
  renderNeverCompletes: boolean
  substituteParserOutput: string | null
  holdRenderAtRevision: number | null
  forcePostInsertionViolation: boolean
  /** Test-only: busy-wait inside insertion to exercise the fail-closed deadline. */
  insertionDelayMs: number
}

export function createDefaultHooks(): TestHooks {
  return {
    failRead: false,
    holdRead: false,
    forceParseThrow: false,
    forceSanitizeThrow: false,
    forceSanitizeInvalid: false,
    renderNeverCompletes: false,
    substituteParserOutput: null,
    holdRenderAtRevision: null,
    forcePostInsertionViolation: false,
    insertionDelayMs: 0,
  }
}

export interface RenderEvent {
  type: string
  revision: number
  at: number
  detail?: string
}

export interface AppStateSnapshot {
  revision: number
  busy: boolean
  pending: boolean
  error: string | null
  empty: boolean
}
