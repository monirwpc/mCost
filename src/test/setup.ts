/** Memory localStorage for tests, installed before any store import. */
const store = new Map<string, string>()

globalThis.localStorage = {
  getItem: k => (store.has(k) ? store.get(k)! : null),
  setItem: (k, v) => { store.set(k, v) },
  removeItem: k => { store.delete(k) },
  clear: () => { store.clear() },
  key: i => Array.from(store.keys())[i] ?? null,
  get length() { return store.size },
}
