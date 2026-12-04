import React from 'react'
import { describe, test, expect, beforeEach } from 'vitest'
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
