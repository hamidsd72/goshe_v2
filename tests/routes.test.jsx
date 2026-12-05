import React from 'react'
import { describe, test, expect, beforeEach, vi } from 'vitest'
import { render, act } from '@testing-library/react'
import { routes } from '@/app/routes'
import { configureRouter, router, matchRoute, guardedPath } from '@/app/router'
import { store } from '@/app/store'
import { installFixtures } from './fixtures'
import { RouterView } from '@/migration/runtime'

beforeEach(() => {
  installFixtures()
  localStorage.setItem('token','test-token'); localStorage.setItem('userId','1')
  store.commit('onStarted')
})

describe('Managed route redirects', () => {
  test('checks the initial pathname before publishing the route', async () => {
    history.replaceState(null, '', '/category/first?filter=active#list')
    let resolveLookup
    const lookup = vi.fn(() => new Promise(resolve => { resolveLookup = resolve }))
    const onRoute = vi.fn()
    const unsubscribe = router.subscribe(onRoute)
    try {
      const navigation = configureRouter(routes, lookup)
      expect(lookup).toHaveBeenCalledWith('/category/first', expect.any(AbortSignal))
      expect(onRoute).not.toHaveBeenCalled()
      const historyLength = history.length
      resolveLookup('/category/second')
      await navigation
      expect(onRoute).toHaveBeenCalledTimes(1)
      expect(router.snapshot().fullPath).toBe('/category/second')
      expect(history.length).toBe(historyLength)
    } finally {
      unsubscribe()
    }
  })

  test('looks up internal navigation and history changes, with the original URL as fallback', async () => {
    const lookup = vi.fn().mockResolvedValueOnce(null).mockResolvedValueOnce('/about')
      .mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce('//example.com')
      .mockResolvedValueOnce('/questions')
    history.replaceState(null, '', '/')
    await configureRouter(routes, lookup)
    await router.push('/category/first')
    expect(router.snapshot().path).toBe('/about')
    await router.replace('/category/second?q=1#list')
    expect(router.snapshot().fullPath).toBe('/category/second?q=1#list')
    await router.push('/category/third')
    expect(router.snapshot().path).toBe('/category/third')

    history.replaceState(null, '', '/category/first')
    const routeChanged = new Promise(resolve => {
      const unsubscribe = router.subscribe(() => { unsubscribe(); resolve() })
    })
    window.dispatchEvent(new PopStateEvent('popstate'))
    await routeChanged
    expect(router.snapshot().path).toBe('/questions')
  })

  test('ignores a redirect response superseded by a newer navigation', async () => {
    let resolveLookup
    const lookup = vi.fn().mockResolvedValueOnce(null)
      .mockImplementationOnce(() => new Promise(resolve => { resolveLookup = resolve }))
      .mockResolvedValueOnce(null)
    history.replaceState(null, '', '/')
    await configureRouter(routes, lookup)
    const stale = router.push('/category/first')
    await router.push('/questions')
    expect(lookup.mock.calls[1][1].aborted).toBe(true)
    resolveLookup('/about')
    await stale
    expect(router.snapshot().path).toBe('/questions')
  })
})
describe('Existing route contracts', () => {
  test.each(routes)('$name: mounts its React page and finishes initial API effects', async route => {
    const path = route.path.replace(/:fullname/g,'test').replace(/:slug/g,'test').replace(/:category/g,'family').replace(/:[a-zA-Z]+/g,'1')
    if (route.meta?.loginRedirect) { localStorage.removeItem('token'); store.commit('onStarted') }
    history.replaceState(null,'',path)
    configureRouter(routes)
    const view = render(<RouterView />)
    await act(async () => { for (let i=0;i<20;i++) await Promise.resolve() })
    expect(view.container.innerHTML.length).toBeGreaterThan(0)
    expect(view.queryByText('نمایش صفحه با خطا مواجه شد')).not.toBeInTheDocument()
  })
  test('static routes take priority over dynamic exam IDs', () => {
    expect(matchRoute('/exam/create',routes).name).toBe('ExamCreate')
  })
  test('accounting legacy alias resolves to the same page', () => {
    expect(matchRoute('/revenue/admin/accounting',routes).component).toBe(matchRoute('/admin/accounting',routes).component)
  })
  test('authentication guards preserve login and dashboard redirects', () => {
    expect(guardedPath(matchRoute('/dashboard',routes),false)).toBe('/login')
    expect(guardedPath(matchRoute('/login',routes),true)).toBe('/dashboard')
  })
  test('unknown routes display a recoverable fallback', async () => {
    history.replaceState(null,'','/does-not-exist'); configureRouter(routes)
    const view = render(<RouterView />)
    expect(view.getByRole('alert')).toHaveTextContent('صفحه پیدا نشد')
    await act(() => router.push('/about'))
    expect(view.queryByRole('alert')).not.toBeInTheDocument()
  })
})
