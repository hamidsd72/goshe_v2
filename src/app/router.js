import { store } from './store'
let records = []
let current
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
export function configureRouter(definitions) { records = definitions; refreshRoute() }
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
  history[replace ? 'replaceState' : 'pushState'](null, '', url.pathname+url.search+url.hash)
  refreshRoute()
  return Promise.resolve()
}
export const router = {
  push: to => navigate(to), replace: to => navigate(to, true),
  go: delta => history.go(delta), back: () => history.back(),
  subscribe(fn) { subscribers.add(fn); return () => subscribers.delete(fn) },
  snapshot() { return current },
}
window.addEventListener('popstate', refreshRoute)
window.addEventListener('storage', event => { if (event.key === 'token') { store.commit('onStarted'); refreshRoute() } })
