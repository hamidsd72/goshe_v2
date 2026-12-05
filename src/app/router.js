import { store } from './store'
let records = []
let current
let resolveRedirect
let pendingNavigation
const subscribers = new Set()
export function matchRoute(pathname, definitions = records) {
  const candidates = definitions.flatMap(r => [r.path, ...[r.alias].flat().filter(Boolean)].map(pattern => ({r, pattern})))
    .sort((a,b) => (a.pattern.match(/:/g)?.length || 0) - (b.pattern.match(/:/g)?.length || 0))
  for (const {r, pattern} of candidates) {
    const keys = []
    const regex = pattern.replace(/\/$/, '').split('/').map(part => {
      if (part.startsWith(':')) { keys.push(part.slice(1)); return '([^/]+)' }
      return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    }).join('/')
    const match = pathname.match(new RegExp('^' + regex + '/?$'))
    if (match) return {...r, params:Object.fromEntries(keys.map((k,i) => [k, decodeURIComponent(match[i+1])]))}
  }
  return {name:'NotFound', params:{}, meta:{}}
}
export function guardedPath(record, authenticated) {
  if (record.meta?.loginRequired && !authenticated) return '/login'
  if (record.meta?.loginRedirect && authenticated) return '/dashboard'
  return null
}
export function refreshRoute() {
  const url = new URL(window.location.href)
  const record = matchRoute(url.pathname)
  const redirect = guardedPath(record, store.state.isAuthenticated)
  if (redirect && url.pathname !== redirect) { history.replaceState(null, '', redirect); return refreshRoute() }
  current = {...record, path:url.pathname, fullPath:url.pathname+url.search+url.hash, query:Object.fromEntries(url.searchParams), hash:url.hash}
  subscribers.forEach(fn => fn())
}
function redirectTarget(url, destination) {
  if (typeof destination !== 'string' || !destination.startsWith('/') ||
      destination.startsWith('//') || /[\\?#\x00-\x20\x7f]/.test(destination)) return url
  const target = new URL(destination, url.origin)
  if (target.origin !== url.origin || target.pathname.startsWith('//') || target.pathname === url.pathname) return url
  return target
}

async function resolveNavigation(url, historyMethod) {
  pendingNavigation?.abort()
  pendingNavigation = null

  let target = url
  if (resolveRedirect) {
    const controller = new AbortController()
    pendingNavigation = controller
    try {
      target = redirectTarget(url, await resolveRedirect(url.pathname, controller.signal))
    } catch {
      // The original page can still open when the lookup fails.
    }
    if (controller.signal.aborted) return
    pendingNavigation = null
  }

  if (historyMethod || target !== url) {
    history[historyMethod || 'replaceState'](null, '', target)
  }
  refreshRoute()
}

/** @param {((path: string, signal: AbortSignal) => Promise<string | null>) | null} lookup */
export function configureRouter(definitions, lookup = null) {
  records = definitions
  resolveRedirect = lookup
  return resolveNavigation(new URL(window.location.href))
}
export function routeHref(to) {
  if (typeof to === 'string') return to
  let path = to.path
  if (!path && to.name) {
    const record = records.find(r => r.name === to.name)
    if (!record) throw Error('Unknown route name: ' + to.name)
    path = record.path.replace(/:([a-zA-Z]+)/g, (_, key) => {
      if (to.params?.[key] == null) throw Error('Missing route parameter: ' + key)
      return encodeURIComponent(to.params[key])
    })
  }
  return (path || '/') + (to.query ? '?' + new URLSearchParams(to.query) : '') + (to.hash || '')
}
function navigate(to, replace = false) {
  const target = routeHref(to)
  const url = new URL(target, window.location.origin)
  if (url.origin !== window.location.origin || !['http:', 'https:'].includes(url.protocol)) return Promise.reject(Error('Invalid internal route'))
  return resolveNavigation(url, replace ? 'replaceState' : 'pushState')
}
export const router = {
  push: to => navigate(to), replace: to => navigate(to, true),
  go: delta => history.go(delta), back: () => history.back(),
  subscribe(fn) { subscribers.add(fn); return () => subscribers.delete(fn) },
  snapshot() { return current },
}
window.addEventListener('popstate', () => resolveNavigation(new URL(window.location.href)))
window.addEventListener('storage', event => {
  if (event.key !== 'token') return
  store.commit('onStarted')
  if (!pendingNavigation) refreshRoute()
})
