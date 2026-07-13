/**
 * Collapses line breaks / excess whitespace so TTS and UI get
 * a single continuous spoken paragraph.
 */
export function normalizeSpokenText(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
