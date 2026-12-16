export const CURRENT_BASE_STORAGE_KEY = "travel-current-base-v1";

export function readCurrentBase(): string | null {
  try {
    const v = localStorage.getItem(CURRENT_BASE_STORAGE_KEY);
    return v && v.trim() ? v.trim() : null;
  } catch {
    return null;
  }
}

export function persistCurrentBase(slug: string) {
  try {
    localStorage.setItem(CURRENT_BASE_STORAGE_KEY, slug);
  } catch {
    /* ignore */
  }
}

export function isKnownBaseSlug(slug: string, knownSlugs: readonly string[]): boolean {
  return knownSlugs.includes(slug);
}