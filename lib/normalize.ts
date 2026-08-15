// Letters that Unicode's NFD decomposition doesn't break into base + combining
// mark (unlike e.g. é, ü, å), so they need an explicit ASCII mapping to fuzzy-match
// reliably regardless of whether the API's data uses the accented or plain spelling.
const EXTRA_CHAR_MAP: Record<string, string> = {
  ø: "o",
  æ: "ae",
};

/** Lowercases, strips diacritics, and removes non-alphanumeric characters for fuzzy name matching. */
export function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[øæ]/g, (char) => EXTRA_CHAR_MAP[char])
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");
}
