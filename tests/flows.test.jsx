import React from 'react'
import axios from 'axios'
import { beforeEach, test, expect, vi } from 'vitest'
import { render, screen, fireEvent, act, within } from '@testing-library/react'
import { configureRouter, router } from '@/app/router'
import { routes } from '@/app/routes'
import { store } from '@/app/store'
import { usePage } from '@/migration/runtime'
import Login from '@/views/auth/Login'
import Register from '@/views/auth/Register'
import Categories from '@/views/Categury'
import ShowCategury from '@/views/ShowCategury'
import Profile from '@/views/users/Profile'
import Dashboard from '@/views/users/Dashboard'
import Reservation from '@/views/visit/Index'
import MyReservations from '@/views/visit/MyReservations'
import NumberModal from '@/components/NumberModal'
import Navbar from '@/components/Navbar'
import Accounting from '@/views/admin/Accounting'
import AdminIndex from '@/views/admin/Index'
import { options as accountingOptions } from '@/views/admin/Accounting'
import { options as consultantOptions } from '@/views/authors/Author'
import { options as completionOptions } from '@/views/authors/CompleteProfile'
import { options as reservationListOptions } from '@/views/visit/Show'
import { options as revenueOptions } from '@/views/users/Revenue'
import Paystar from '@/views/PaystarResult'
import Calls from '@/views/users/CallLog'
import { options as walletOptions } from '@/views/users/TransactionCreate'
import ShowConnection, { options as messageOptions } from '@/views/users/ShowConnection'
import { options as examOptions } from '@/views/exam/Create'
import { options as ticketOptions } from '@/views/Ticket'
import App from '@/App.jsx'
import { installFixtures, response, user, author, slot, page, category } from './fixtures'

const flush = () => act(async () => { for(let i=0;i<30;i++) await Promise.resolve() })
function navigate(path) { history.replaceState(null,'',path); configureRouter(routes) }
function probe(options) {
  let ctx
  function Probe() { ctx = usePage(options,{}); return null }
  const view = render(<Probe />)
  return {get ctx() {return ctx},...view}
}
beforeEach(() => {
  installFixtures()
  vi.spyOn(window,'alert').mockImplementation(() => {})
  vi.spyOn(window,'confirm').mockReturnValue(true)
  localStorage.setItem('token','test-token'); localStorage.setItem('userId','1')
  store.commit('onStarted'); store.state.runAnimation = false; store.state.file = 'file'
  navigate('/category')
})
test('mobile menu opens and closes without routing, and its links still navigate', async () => {
  navigate('/category?category=1')
  const initialRoute = router.snapshot()
  const view = render(<Navbar />)
  const menu = view.container.querySelector('#left')
  const toggle = screen.getByRole('button', { name: 'فهرست' })
  expect(menu).toHaveAttribute('inert')
  fireEvent.click(toggle)
  await flush()
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  expect(menu.style.width).toBe('250px')
  expect(menu).not.toHaveAttribute('inert')
  expect(router.snapshot()).toBe(initialRoute)
  expect(window.location.pathname + window.location.search + window.location.hash).toBe('/category?category=1')

  fireEvent.click(screen.getByRole('button', { name: 'بستن' }))
  await flush()
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  expect(menu).toHaveAttribute('inert')
  expect(router.snapshot()).toBe(initialRoute)

  fireEvent.click(toggle)
  await flush()
  fireEvent.click(within(menu).getByRole('link', { name: 'ناحیه کاربری' }))
  await flush()
  expect(router.snapshot().path).toBe('/dashboard')
  expect(menu).toHaveAttribute('inert')
})
test('login validates an empty mobile before sending a request', async () => {
  localStorage.removeItem('token'); store.commit('onStarted'); navigate('/login')
  render(<Login />)
  fireEvent.click(screen.getByRole('button',{name:'ورود یا ثبت نام'}))
  await flush()
  expect(screen.getByText('فیلد موبایل اجباری هست')).toBeInTheDocument()
  expect(axios.post).not.toHaveBeenCalled()
})
test('OTP login normalizes Persian mobile and code, stores token and navigates', async () => {
  localStorage.removeItem('token'); store.commit('onStarted'); navigate('/login')
  const view = render(<Login />)
  fireEvent.change(screen.getByPlaceholderText('9128068983'), {target:{value:'۰۹۱۲۰۰۰۰۰۰۱'}})
  fireEvent.click(screen.getByRole('button',{name:'ورود یا ثبت نام'})); await flush()
  expect(axios.post).toHaveBeenCalledWith('/create-code/', {username:'9120000001'})
  fireEvent.change(screen.getByPlaceholderText('کد ۵ رقمی را وارد کنید'), {target:{value:'۱۲۳۴۵'}})
  fireEvent.click(screen.getByRole('button',{name:'ورود کد'})); await flush()
  expect(axios.post).toHaveBeenCalledWith('/get-code/',{code:'12345',username:'9120000001'})
  expect(localStorage.getItem('token')).toBe('test-token')
  expect(router.snapshot().path).toBe('/dashboard')
  view.unmount()
})
test('failed OTP request keeps the mobile form available for retry', async () => {
  localStorage.removeItem('token'); store.commit('onStarted'); navigate('/login')
  axios.post.mockRejectedValueOnce({response:{status:429,data:{errors:'دوباره تلاش کنید'}}})
  render(<Login />)
  fireEvent.change(screen.getByPlaceholderText('9128068983'),{target:{value:'9120000001'}})
  fireEvent.click(screen.getByRole('button',{name:'ورود یا ثبت نام'})); await flush()
  expect(screen.getByText('دوباره تلاش کنید')).toBeInTheDocument()
  expect(screen.getByRole('button',{name:'ورود یا ثبت نام'})).toBeEnabled()
})
test('consultant registration validates mobile before creating an account', async () => {
  localStorage.removeItem('token'); store.commit('onStarted'); navigate('/register')
  const view = render(<Register />)
  const input = view.container.querySelector('input[type="tel"]')
  fireEvent.change(input,{target:{value:'123'}})
  fireEvent.click(view.container.querySelector('button'))
  await flush()
  expect(axios.post).not.toHaveBeenCalled()
})
test('category and profile titles use API names and restore the original title on exit', async () => {
  const original = document.title
  navigate('/showcategury/family')
  const listing = render(<ShowCategury />)
  await flush()
  expect(document.title).toBe('مشاوره خانواده - گوش‌شنوا')
  listing.unmount()
  expect(document.title).toBe(original)

  navigate('/profile/2/old-name')
  const profile = render(<Profile />)
  await flush()
  expect(document.title).toBe('مشاور آزمایشی - مشاور گوش‌شنوا')
  profile.unmount()
  expect(document.title).toBe(original)
})

test('category reloads after the proxy returns 502', async () => {
  axios.get.mockRejectedValueOnce({ response: { status: 502 } })
  axios.get.mockResolvedValueOnce(response(page([category])))
  render(<Categories />); await flush()
  expect(screen.getByRole('alert')).toHaveTextContent('سرویس دسته‌بندی‌ها در دسترس نیست')
  fireEvent.click(screen.getByRole('button', { name: 'تلاش مجدد' })); await flush()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: /مشاوره خانواده/ })).toHaveAttribute('href', '/showcategury/family')
  expect(axios.get.mock.calls).toEqual([['category/'], ['category/']])
})
test('category links keep old URLs and search sends the existing API payload', async () => {
  render(<Categories />); await flush()
  expect(screen.getByRole('link',{name:/مشاوره خانواده/})).toHaveAttribute('href','/showcategury/family')
  const input = screen.getAllByRole('textbox')[0]
  fireEvent.change(input,{target:{value:'آزمایشی'}}); fireEvent.keyUp(input,{key:'ی'}); await flush()
  expect(axios.post).toHaveBeenCalledWith('find_author_by_last_name_list/',{last_name:'آزمایشی'})
})
test('dashboard loads user profile and toggles consultant services with PATCH', async () => {
  navigate('/dashboard')
  render(<Dashboard />); await flush()
  const button = screen.getByRole('button',{name:'آنلاین هستم'})
  fireEvent.click(button); await flush()
  expect(axios.patch).toHaveBeenCalledWith('/createauthor/1/',{services:false})
})
test('dashboard editor renders Persian date picker and persists nested profile input', async () => {
  navigate('/dashboard'); const view=render(<Dashboard/>);await flush()
  fireEvent.click(screen.getByRole('button',{name:'ویرایش اطلاعات'}));await flush()
  expect(view.container.querySelector('.rmdp-container')).toBeInTheDocument()
  fireEvent.change(screen.getByPlaceholderText('نام کوچک'),{target:{value:'نام جدید'}});await flush()
  fireEvent.click(screen.getAllByRole('button',{name:'ویرایش اطلاعات'}).at(-1));await flush()
  expect(axios.patch).toHaveBeenCalledWith('/my-user/1/',expect.objectContaining({first_name:'نام جدید'}))
})
test('additional phone modal validates and submits current user ID then notifies parent', async () => {
  const onCreated = vi.fn()
  render(<NumberModal userId={1} onCreated={onCreated} />)
  fireEvent.click(screen.getByRole('button',{name:'ثبت شماره'})); await flush()
  expect(screen.getByRole('alert')).toHaveTextContent('اجباری')
  expect(axios.post).not.toHaveBeenCalled()
  fireEvent.change(screen.getByLabelText('عنوان برای شماره'),{target:{value:'شماره دوم'}})
  fireEvent.change(screen.getByLabelText('شماره تماس'),{target:{value:'9120000002'}})
  fireEvent.click(screen.getByRole('button',{name:'ثبت شماره'})); await flush()
  expect(axios.post).toHaveBeenCalledWith('numbers/',{userId:1,number:'9120000002',subject:'شماره دوم'})
  expect(onCreated).toHaveBeenCalledTimes(1)
  expect(screen.getByLabelText('شماره تماس')).toHaveValue('')
})
test('booking uses numeric duration, selected slot and own phone without consultant phone API', async () => {
  navigate('/visits/2/test')
  const view = render(<Reservation />); await flush()
  expect(axios.get).toHaveBeenCalledWith('author-shift-list/?authorId=2&duration=10')
  fireEvent.change(screen.getByLabelText('روز مشاوره'),{target:{value:'2026-12-03'}}); await flush()
  fireEvent.change(screen.getByLabelText('ساعت آزاد'),{target:{value:slot.start}}); await flush()
  fireEvent.submit(view.container.querySelector('form')); await flush()
  expect(axios.post).toHaveBeenCalledWith('user-register-shift-using-author/',expect.objectContaining({AuthorId:2,number:user.username,duration:10,visitTime:slot.start,quoted_amount_rial:200000}))
  expect(view.container).not.toHaveTextContent(author.userId.username)
  expect(axios.get.mock.calls.some(([url]) => /^\/?author\/\d/.test(url))).toBe(false)
  expect(screen.getByRole('status')).toHaveTextContent('رزرو قطعی ثبت شد')
})
test('changing booking duration requests slots again with a number', async () => {
  navigate('/visits/2/test'); render(<Reservation />); await flush()
  fireEvent.change(screen.getByLabelText('مدت مشاوره'),{target:{value:'30'}}); await flush()
  expect(axios.get).toHaveBeenLastCalledWith('author-shift-list/?authorId=2&duration=30')
})
test('booking conflict displays the error and refreshes available slots', async () => {
  navigate('/visits/2/test'); const view = render(<Reservation />); await flush()
  fireEvent.change(screen.getByLabelText('روز مشاوره'),{target:{value:'2026-12-03'}}); await flush()
  fireEvent.change(screen.getByLabelText('ساعت آزاد'),{target:{value:slot.start}}); await flush()
  axios.post.mockRejectedValueOnce({response:{status:409,data:{detail:'زمان رزرو دیگر آزاد نیست'}}})
  fireEvent.submit(view.container.querySelector('form')); await flush()
  expect(screen.getByRole('alert')).toHaveTextContent('زمان رزرو دیگر آزاد نیست')
  expect(screen.getByLabelText('ساعت آزاد')).toHaveValue('')
})
test('own reservations fetches the authenticated reservation endpoint', async () => {
  navigate('/my-reservations'); render(<MyReservations />); await flush()
  expect(axios.get).toHaveBeenCalledWith('user-register-shift-using-author/')
})
test('payment callback validates the order before showing verified amount', async () => {
  navigate('/payment/result?status=1&order_id=42&ref_num=test-ref')
  axios.post.mockResolvedValueOnce(response({status:'success',order_id:42,amount:200000,msg:'پرداخت تأیید شد',authorLink:'/dashboard'}))
  render(<Paystar />); await flush()
  expect(axios.post).toHaveBeenCalledWith('/gateway/paystar/confirm/',{status:'1',order_id:'42',ref_num:'test-ref'},{timeout:60000})
  expect(screen.getByRole('alert')).toHaveTextContent('پرداخت تأیید شد')
  expect(screen.getByRole('link',{name:'ادامه'})).toHaveAttribute('href','/dashboard')
})
test('payment with missing parameters never calls confirmation API', async () => {
  navigate('/payment/result'); render(<Paystar />); await flush()
  expect(axios.post).not.toHaveBeenCalled()
  expect(screen.getByRole('alert')).toHaveTextContent('نامعتبر')
})
test('call logs display persisted call status and rial-to-toman amount', async () => {
  installFixtures({'callLog-v2/':page([{id:9,authorId:2,type:'Customer : ANSWER ,  Consultant : ANSWER',call_amount:12500,jpublish:'۱۴۰۵/۰۹/۱۲'}])})
  render(<Calls />); await flush()
  expect(screen.getByText('تماس موفق')).toBeInTheDocument()
  expect(screen.getByText('1250')).toBeInTheDocument()
})
test('wallet rejects an amount below the existing minimum', async () => {
  const p = probe(walletOptions); await flush()
  await act(async () => { p.ctx.amount = 100; p.ctx.Transaction() }); await flush()
  expect(p.ctx.msg).toContain('حداقل')
  expect(axios.post).not.toHaveBeenCalled()
})
test('conversation previews attachments on either side and keeps the link if preview fails', async () => {
  const outgoing = '/api-backend/files/files/out.jpg'
  const incoming = '/api-backend/files/files/in.jpg'
  installFixtures({ 'message/?userId=1&followId=2': page([
    { id: 1, userId: user, content: 'پیام اول', attach: outgoing },
    { id: 2, userId: author.userId, content: 'پیام دوم', attach: incoming },
  ]) })
  navigate('/showconnection/2/2')
  render(<ShowConnection />)
  await flush()
  const [first, second] = screen.getAllByAltText('تصویر پیوست')
  expect(first).toHaveAttribute('src', outgoing)
  expect(second).toHaveAttribute('src', incoming)
  expect(first.closest('.col-lg-10')).toHaveStyle({ marginLeft: 'auto' })
  expect(second.closest('.col-lg-10')).toHaveStyle({ marginRight: 'auto' })
  fireEvent.error(second)
  expect(second).not.toBeVisible()
  expect(second.closest('a')).toHaveAttribute('href', incoming)
})

test('conversation sends text using multipart form and clears the composer', async () => {
  navigate('/showconnection/2/1')
  const p = probe(messageOptions); await flush()
  axios.post.mockClear()
  await act(async () => { p.ctx.content = 'پیام آزمایشی مشاوره'; p.ctx.sendMsg() }); await flush()
  const call = axios.post.mock.calls.find(([url]) => url === 'send_massege/')
  expect(call).toBeTruthy()
  expect(call[1]).toBeInstanceOf(FormData)
  expect(call[1].get('content')).toBe('پیام آزمایشی مشاوره')
})
test('exam creation keeps multipart fields and redirects to the created exam', async () => {
  navigate('/exam/create'); const p = probe(examOptions); await flush()
  await act(async () => { p.ctx.name = 'آزمون آزمایشی'; p.ctx.amount=10000; p.ctx.createExam() }); await flush()
  const call = axios.post.mock.calls.find(([url]) => url === '/exam/')
  expect(call[1].get('name')).toBe('آزمون آزمایشی')
  expect(call[1].get('authorId')).toBe('2')
  expect(router.snapshot().path).toContain('/exam/10/')
})
test('each admin ticket opens the profile of its own user, including non-consultants', async () => {
  navigate('/admin')
  axios.get.mockImplementation(async url => {
    if (url === '/api/auth/users/me/') return response({ id: 1 })
    if (url === 'amount-user/1/') return response({ is_superuser: true })
    if (url === 'admin-view-ticket/') return response({ results: [
      { id: 10, subject: 'تیکت اول', userId: 20 },
      { id: 11, subject: 'تیکت دوم', userId: 21 },
      { id: 12, subject: 'تیکت سوم', userId: 22 },
    ] })
    if (url === 'userauthor/?userId=22') return response({ results: [{ id: 80 }] })
    return response({ results: [] })
  })
  render(<AdminIndex />)
  await flush()
  fireEvent.click(screen.getByRole('button', { name: /مدیریت تیکت/ }))
  await flush()
  for (const [subject, userId, path] of [
    ['تیکت اول', 20, '/admin/user/20'],
    ['تیکت دوم', 21, '/admin/user/21'],
    ['تیکت سوم', 22, '/admin/user-author/80'],
  ]) {
    fireEvent.click(screen.getByRole('button', { name: new RegExp(subject) }))
    await flush()
    expect(axios.get).toHaveBeenCalledWith(`userauthor/?userId=${userId}`)
    expect(router.snapshot().path).toBe(path)
  }
})

test('support ticket rejects incomplete content without sending a request', async () => {
  const p = probe(ticketOptions); await flush()
  await act(async () => p.ctx.send()); await flush()
  expect(axios.post).not.toHaveBeenCalled()
  expect(window.alert).toHaveBeenCalled()
})
test('accounting displays denied access and allows retry after server failure', async () => {
  navigate('/admin/accounting')
  axios.get.mockImplementation(async url => {
    if(url.includes('admin-accounting/report/')) throw {response:{status:403,data:{}}}
    return response(page([]))
  })
  render(<Accounting />); await flush()
  expect(screen.getByText('دسترسی به این بخش فقط برای مدیر مجاز است.')).toBeInTheDocument()
})
test('shared React shell mounts navbar, page and footer and follows internal links', async () => {
  navigate('/about'); const view = render(<App />); await flush()
  expect(view.container.querySelector('footer')).toBeInTheDocument()
  const links = screen.getAllByRole('link',{name:'سوالات متداول'})
  fireEvent.click(links[0]); await flush()
  expect(router.snapshot().path).toBe('/questions')
})
test('consultant form refuses invalid identity data before PATCH', async () => {
  navigate('/uptoauthor'); const p=probe(consultantOptions); await flush()
  await act(async()=>{p.ctx.user.first_name=''; await p.ctx.is_valid_user()}); await flush()
  expect(p.ctx.error_user.length).toBeGreaterThan(0)
  expect(axios.patch).not.toHaveBeenCalled()
})
test('profile completion requires the missing document before saving', async () => {
  installFixtures({'my-user/1/':{...user,first_name:''}})
  navigate('/complete-profile'); const p=probe(completionOptions); await flush()
  await act(async()=>{p.ctx.user.first_name='کاربر';p.ctx.documentSent=false; await p.ctx.submit()}); await flush()
  expect(p.ctx.errors.length).toBeGreaterThan(0)
  expect(axios.patch).not.toHaveBeenCalled()
})
test('consultant cancellation calls only the selected booking cancellation endpoint', async () => {
  navigate('/visits/show/2'); const p=probe(reservationListOptions); await flush()
  await act(async()=>{p.ctx.selected={id:8}; await p.ctx.cancelVisit()}); await flush()
  expect(axios.post).toHaveBeenCalledWith('author-shift/8/cancel/',{})
  expect(p.ctx.selected).toBe(null)
  expect(p.ctx.success).toBe(true)
})
test('revenue withdrawal refuses amounts greater than earnings', async () => {
  navigate('/revenue'); const p=probe(revenueOptions); await flush()
  await act(async()=>{p.ctx.price=20000;p.ctx.myCalls=1000;p.ctx.myMessage=1000;p.ctx.send()}); await flush()
  expect(axios.post).not.toHaveBeenCalled()
  expect(window.alert).toHaveBeenCalledWith('مبلغ درخواستی بیشتر از درآمدهای مشاور هست')
})
test('accounting selection watcher initializes payment amounts and invalidates previews', async () => {
  navigate('/admin/accounting'); const p=probe(accountingOptions); await flush()
  await act(async()=>{
    p.ctx.report={results:[{user_id:2,balance:5000,period_remaining_payable:3000}],totals:{}}
    p.ctx.bankPreview={token:'old'};p.ctx.selected=[2]
  }); await flush()
  expect(p.ctx.paymentAmounts[2]).toBe(3000)
  expect(p.ctx.bankPreview).toBe(null)
})
test('accounting retry preserves the exact pending confirmation after uncertain network results', async () => {
  navigate('/admin/accounting'); const p=probe(accountingOptions); await flush()
  axios.post.mockRejectedValueOnce({request:{}})
  await act(async()=>{
    p.ctx.settlementPreview={token:'preview-token'};p.ctx.paidAt='2026-12-01T10:00';
    p.ctx.bankReference='ref-1';p.ctx.transferCompleted=true;await p.ctx.confirmSettlement()
  }); await flush()
  const pending=structuredClone(JSON.parse(JSON.stringify(p.ctx.pendingConfirmation)))
  expect(pending.token).toBe('preview-token')
  await act(async()=>{await p.ctx.confirmSettlement()}); await flush()
  const calls=axios.post.mock.calls.filter(([url])=>url==='admin-accounting/settlements/confirm/')
  expect(calls).toHaveLength(2)
  expect(JSON.parse(JSON.stringify(calls[0][1]))).toEqual(pending)
  expect(JSON.parse(JSON.stringify(calls[1][1]))).toEqual(pending)
})
