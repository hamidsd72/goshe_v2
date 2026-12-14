import React from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import axios from 'axios'
import { configureRouter } from '@/app/router'
import { routes } from '@/app/routes'
import ShowCategury from '@/views/ShowCategury.jsx'
import { author, installFixtures, page, response } from './fixtures'

vi.mock('@/components/ShowCategory.jsx', () => ({
  default: ({ item }) => <p>{item.userId.first_name}</p>,
}))

test('contact labels select the filter, ignore older responses, and retry a failed page', async () => {
  history.replaceState(null, '', '/showcategury/law')
  configureRouter(routes)
  const base = 'author/?services=1&status=1&category=law'
  const call = base + '&contact_type=c'
  const message = base + '&contact_type=m'
  const next = message + '&page=2'
  installFixtures({ [base]: page([]) })
  const fixtureGet = axios.get.getMockImplementation()
  let resolveCall
  let pageAttempts = 0
  const dual = { ...author, userId: { ...author.userId, first_name: 'مشاور دوکاره' } }
  axios.get.mockImplementation(url => {
    if (url === call) return new Promise(resolve => { resolveCall = resolve })
    if (url === message) return Promise.resolve(response({ ...page([dual]), next }))
    if (url === next && ++pageAttempts === 1) return Promise.reject(new Error('offline'))
    return fixtureGet(url)
  })

  render(<ShowCategury />)
  await screen.findByText('مشاوری برای این نوع ارتباط پیدا نشد.')
  expect(screen.getByRole('radio', { name: 'همه' })).toBeChecked()
  await act(async () => fireEvent.click(screen.getByText('مشاوره تلفنی')))
  expect(axios.get).toHaveBeenCalledWith(call)
  expect(screen.getByRole('radio', { name: 'مشاوره تلفنی' })).toBeChecked()
  expect(screen.getByRole('status')).toHaveTextContent('در حال دریافت مشاوران')
  await act(async () => fireEvent.click(screen.getByText('مشاوره متنی')))
  expect(axios.get).toHaveBeenCalledWith(message)
  expect(screen.getByText('مشاور دوکاره')).toBeInTheDocument()
  await act(async () => resolveCall(response(page([]))))
  expect(screen.getByText('مشاور دوکاره')).toBeInTheDocument()

  await act(async () => fireEvent.click(screen.getByText('صفحه بعد')))
  expect(screen.getByRole('alert')).toHaveTextContent('دریافت فهرست مشاوران ممکن نشد')
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'تلاش مجدد' })))
  expect(axios.get).toHaveBeenLastCalledWith(next)
  expect(pageAttempts).toBe(2)
  expect(screen.getByRole('radio', { name: 'مشاوره متنی' })).toBeChecked()
  await act(async () => fireEvent.click(screen.getByText('همه')))
  expect(axios.get).toHaveBeenLastCalledWith(base)
})
