/**
 * localStorage persistence with a recoverable failure path:
 * a corrupt payload is backed up under a `.corrupt` key and we start empty,
 * so the app never bricks itself on bad data.
 */

const PREFIX = 'mcost'

export function readJSON<T>(key: string, fallback: T): { data: T; recovered: boolean } {
  try {
    const raw = localStorage.getItem(`${PREFIX}.${key}`)
    if (raw === null) return { data: fallback, recovered: false }
    return { data: JSON.parse(raw) as T, recovered: false }
  } catch {
    try {
      const raw = localStorage.getItem(`${PREFIX}.${key}`)
      if (raw !== null) localStorage.setItem(`${PREFIX}.${key}.corrupt`, raw)
      localStorage.removeItem(`${PREFIX}.${key}`)
    } catch {
      // storage unavailable; nothing else we can do
    }
    return { data: fallback, recovered: true }
  }
}

export function writeJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(`${PREFIX}.${key}`, JSON.stringify(value))
  } catch {
    // quota exceeded or storage unavailable; keep in-memory state
  }
}

export function removeKey(key: string): void {
  try {
    localStorage.removeItem(`${PREFIX}.${key}`)
  } catch {
    // ignore
  }
}
