import React, { useEffect, useRef, useReducer, useSyncExternalStore } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { reactive } from '@/app/reactive'
import { router, routeHref } from '@/app/router'
import { store } from '@/app/store'
import DatePicker from './DatePicker'
import { findIconDefinition } from '@/app/icons'
import { migrateBootstrapProps } from './bootstrap5'

const assets = import.meta.glob('../assets/*', { eager:true, query:'?url', import:'default' })
export function asset(name) {
  const key = name.replace(/^@\/assets\//, '../assets/')
  const nested = name.replace(/^@\/assets\//, '')
  if (Object.values(assets).includes(nested)) return nested
  if (!(key in assets)) throw Error('Missing asset: ' + name)
  return assets[key]
}
export function classes(value) {
  if (!value) return ''
  if (Array.isArray(value)) return value.map(classes).filter(Boolean).join(' ')
  if (typeof value === 'object') return Object.keys(value).filter(k => value[k]).join(' ')
  return String(value)
}
export function style(value) {
  if (!value) return {}
  if (typeof value === 'object') return value
  return Object.fromEntries(value.split(';').filter(v => v.includes(':')).map(v => {
    const split = v.indexOf(':')
    return [v.slice(0,split).trim().replace(/-([a-z])/g, (_,c) => c.toUpperCase()), v.slice(split+1).replace(/!important/g,'').trim()]
  }))
}
export const text = value => value == null ? '' : typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)
export function list(value, render) {
  const entries = typeof value === 'number' ? Array.from({length:Math.max(0,value)}, (_,i) => [i,i+1]) : Object.entries(value || {})
  return entries.map(([key,item], index) => {
    const result = render(item, Array.isArray(value) || typeof value === 'number' ? index : key, index)
    return React.isValidElement(result) && result.key == null ? React.cloneElement(result,{key}) : result
  })
}
function modelOption(option) {
  try { return JSON.parse(option.dataset.modelValue) } catch { return option.value }
}
export function element(type, original, component, ...children) {
  const props = {...original}
  if ('className' in props) props.className = classes(props.className)
  // Converted pages still carry Bootstrap 4 markup. Adapt it at the render boundary.
  migrateBootstrapProps(type, props)
  if (type === 'i' && props.className) {
    const names = props.className.split(/\s+/)
    const iconName = names.find(name => name.startsWith('fa-') && !['fa-solid','fa-regular','fa-brands','fa-fw','fa-spin','fa-lg','fa-sm','fa-xs','fa-2x','fa-3x'].includes(name))?.slice(3)
    const prefix = names.some(name => ['fab','fa-brands'].includes(name)) ? 'fab' : names.some(name => ['far','fa-regular'].includes(name)) ? 'far' : 'fas'
    const icon = iconName && findIconDefinition({prefix,iconName})
    if (icon) return React.createElement(FontAwesomeIcon, {...props, icon})
  }
  if ('style' in props) props.style = style(props.style)
  if (props.__show === false) props.style = {...props.style, display:'none'}
  delete props.__show
  const model = props.__model
  delete props.__model
  const inputType = props.__inputType
  delete props.__inputType
  if (component && props.className !== undefined) props.className = classes(props.className)
  if (model) {
    if (component) { props.modelValue = model.value; props.onModelChange = model.set }
    else {
      const previous = props.onChange
      if (inputType === 'checkbox') props.checked = Array.isArray(model.value) ? model.value.includes(props.value) : !!model.value
      else if (inputType === 'radio') props.checked = model.value === props.value
      else props.value = model.value ?? (props.multiple ? [] : '')
      props.onChange = event => {
        const target = event.target
        let value
        if (inputType === 'checkbox') value = Array.isArray(model.value) ? target.checked ? [...model.value, props.value] : model.value.filter(v => v !== props.value) : target.checked
        else if (inputType === 'radio') value = props.value
        else if (type === 'select') value = props.multiple ? [...target.selectedOptions].map(modelOption) : modelOption(target.selectedOptions[0])
        else value = target.value
        if (model.number && value !== '') { const number = Number(value); if (Number.isFinite(number)) value = number }
        model.set(value)
        previous?.(event)
      }
    }
  }
  if (!model && 'checked' in props && !props.onChange) props.onChange = () => {}
  if (!model && 'value' in props && props.onInput && !props.onChange) props.onChange = () => {}
  if (type === 'option' && props.value !== undefined) props['data-model-value'] = JSON.stringify(props.value)
  // React does not allow children for void DOM elements.
  const voidTag = typeof type === 'string' && /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/.test(type)
  if (voidTag || props.dangerouslySetInnerHTML) return React.createElement(type, props)
  return React.createElement(type, props, ...children)
}
export function RouterLink({to, children, ...props}) {
  const route = useSyncExternalStore(router.subscribe, router.snapshot)
  const href = routeHref(to)
  const exact = route?.path === href.split('?')[0]
  return <a {...props} className={classes([props.className, exact && 'router-link-active router-link-exact-active'])} aria-current={exact ? 'page' : undefined} href={href} onClick={event => {
    props.onClick?.(event)
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || props.target === '_blank') return
    event.preventDefault(); router.push(to)
  }}>{children}</a>
}
export function inheritAttrs(tree, props, options) {
  if (!React.isValidElement(tree)) return tree
  if (tree.type === React.Fragment) {
    const nodes = React.Children.toArray(tree.props.children).filter(Boolean)
    if (nodes.length !== 1) return tree
    return inheritAttrs(nodes[0], props, options)
  }
  const attrs = Object.fromEntries(Object.entries(props).filter(([key]) => !Object.hasOwn(options.props || {}, key) && key !== 'children' && !key.startsWith('on') && key !== 'modelValue'))
  if (!Object.keys(attrs).length) return tree
  if (attrs.className) attrs.className = classes([tree.props.className, attrs.className])
  if (attrs.style) attrs.style = {...style(tree.props.style), ...style(attrs.style)}
  return React.cloneElement(tree, attrs)
}
export function RouterView() {
  const route = useSyncExternalStore(router.subscribe, router.snapshot)
  const Page = route?.component
  return Page ? <Page key={route.path} /> : <div className="container py-5" role="alert">صفحه پیدا نشد <RouterLink to="/category">مشاهده مشاوران</RouterLink></div>
}
const normalize = name => name.replace(/-/g,'').toLowerCase()
export function resolve(options, name) {
  const globals = {'router-link':RouterLink, 'router-view':RouterView, 'font-awesome-icon':FontAwesomeIcon, 'date-picker':DatePicker}
  if (globals[name]) return globals[name]
  const entry = Object.entries(options.components || {}).find(([key]) => normalize(key) === normalize(name))
  if (!entry) throw Error('Unresolved migrated component: ' + name)
  return entry[1]
}
export function usePage(options, props) {
  const route = useSyncExternalStore(router.subscribe, router.snapshot)
  useSyncExternalStore(store.subscribe, store.snapshot)
  const [, rerender] = useReducer(v => v+1, 0)
  const saved = useRef(null)
  if (!saved.current) {
    const instance = { props, route, mounted:false, disposed:false, pending:false, dirty:new Set(), timers:new Map(), refs:{} }
    let ctx
    const changed = key => {
      instance.dirty.add(key)
      if (instance.pending || !instance.mounted || instance.disposed) return
      instance.pending = true
      queueMicrotask(() => {
        instance.pending = false
        if (instance.disposed) return
        const dirty = [...instance.dirty]; instance.dirty.clear()
        for (const key of dirty) {
          const watcher = options.watch?.[key]
          if (watcher) (typeof watcher === 'function' ? watcher : watcher.handler).call(ctx, ctx[key])
        }
        rerender()
      })
    }
    const special = {
      $store:store, $router:router, $refs:instance.refs,
      $emit(name, ...args) { instance.props['on'+name[0].toUpperCase()+name.slice(1)]?.(...args) },
      $nextTick: callback => Promise.resolve().then(() => callback?.call(ctx)),
      $timeout(callback, delay, ...args) {
        if (instance.disposed) return
        const id = setTimeout(() => { instance.timers.delete(id); if (!instance.disposed) callback(...args) }, delay)
        instance.timers.set(id,clearTimeout); return id
      },
      $interval(callback,delay) { const id = setInterval(callback,delay); instance.timers.set(id,clearInterval); return id },
    }
    const data = reactive({},changed)
    const methods = {}
    ctx = new Proxy({}, {
      get(_,key) {
        if (key === '$route') return instance.route || {params:{},query:{}}
        if (key in special) return special[key]
        if (key in data) return data[key]
        if (key in methods) return methods[key]
        if (options.computed?.[key]) {
          const computed = options.computed[key]
          return (typeof computed === 'function' ? computed : computed.get).call(ctx)
        }
        if (key in instance.props) return instance.props[key]
        const spec = options.props?.[key]
        if (spec && 'default' in spec) return typeof spec.default === 'function' ? spec.default() : spec.default
        return undefined
      },
      set(_,key,value) {
        if (options.computed?.[key]?.set) options.computed[key].set.call(ctx,value)
        else data[key] = value
        return true
      },
    })
    for (const [key,method] of Object.entries(options.methods || {})) methods[key] = method.bind(ctx)
    Object.assign(data, options.data?.call(ctx) || {})
    instance.dirty.clear()
    instance.ctx = ctx
    saved.current = instance
  }
  const instance = saved.current
  instance.props = props
  instance.route = route
  useEffect(() => {
    instance.disposed = false; instance.mounted = true
    options.created?.call(instance.ctx)
    options.mounted?.call(instance.ctx)
    return () => {
      options.beforeUnmount?.call(instance.ctx)
      instance.disposed = true; instance.mounted = false
      instance.timers.forEach((clear,id) => clear(id)); instance.timers.clear()
      options.unmounted?.call(instance.ctx)
    }
  }, [instance, options])
  const priorRoute = useRef(route)
  useEffect(() => {
    if (priorRoute.current !== route) {
      const watcher = options.watch?.$route
      watcher?.call(instance.ctx, route, priorRoute.current)
      priorRoute.current = route
    }
  }, [route, options, instance])
  return instance.ctx
}
