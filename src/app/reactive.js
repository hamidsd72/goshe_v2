// Temporary state bridge for phase-one migration. No Vue runtime dependency.
export function reactive(value, changed, cache = new WeakMap(), path = '') {
  if (!value || Object.getPrototypeOf(value) !== Object.prototype && !Array.isArray(value)) return value
  if (cache.has(value)) return cache.get(value)
  const proxy = new Proxy(value, {
    get(target, key) { return reactive(Reflect.get(target, key), changed, cache, path || String(key)) },
    set(target, key, next) {
      if (Object.is(target[key], next)) return true
      Reflect.set(target, key, next)
      changed(path || String(key))
      return true
    },
    deleteProperty(target, key) { Reflect.deleteProperty(target, key); changed(path || String(key)); return true },
  })
  cache.set(value, proxy)
  cache.set(proxy, proxy)
  return proxy
}
