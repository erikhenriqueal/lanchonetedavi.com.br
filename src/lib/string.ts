export function normalize(
  str: string,
  options?: {
    removeSpaces?: boolean;
    spacesReplacer?: string;
  },
): string {
  let normalized = str.normalize("NFD").replace(/[\W]/g, "");
  if (options?.removeSpaces) {
    normalized = normalized.trim();
  }
  if (options?.spacesReplacer) {
    normalized = normalized.replace(/\s+/g, options.spacesReplacer);
  }
  return normalized.toLowerCase();
}
