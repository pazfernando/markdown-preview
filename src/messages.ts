/**
 * Exact user-facing messages required by WI-MDP-001 (FR-06, FR-07, FR-18,
 * FR-19, FR-20, FR-16). Do not paraphrase: tests assert these strings.
 */
export const MESSAGES = {
  chooseMd: 'Choose a .md file.',
  encoding: 'Cannot open file: use UTF-8 encoding.',
  tooLarge: 'File too large. Maximum: 512 KiB.',
  readFailed: 'Cannot read this file. Try again.',
  renderFailed: 'Preview unavailable. Your text is kept.',
  empty: 'Nothing to preview',
  opening: 'Opening file\u2026',
  updating: 'Preview updating\u2026',
} as const
