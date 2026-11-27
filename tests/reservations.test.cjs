const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const { parse, compileTemplate } = require('@vue/compiler-sfc')
const helpers = require('../src/utils/reservations.cjs')
function component(file, axios) {
  const source = fs.readFileSync(path.join(__dirname, '../src/views/visit', file), 'utf8')
  const { descriptor } = parse(source)
  const compiled = compileTemplate({ source: descriptor.template.content, filename: file, id: file })
  assert.deepEqual(compiled.errors, [])
  const storage = new Map()
  const sandbox = { URL, sessionStorage: {
    setItem: (k, v) => storage.set(k, v), getItem: k => storage.get(k), removeItem: k => storage.delete(k)
  }, window: { location: { assign: url => { sandbox.redirect = url } } }, module: { exports: {} }, require: () => helpers, axios, Intl, Math }
  vm.runInNewContext(descriptor.script.content.replace(/^import .+$/gm, '').replace('export default', 'module.exports ='), sandbox)
  const definition = sandbox.module.exports
  const instance = { ...definition.data(), $route: { params: { id: '7' }, path: '/visits/7/name', query: {} }, $store: { state: {} } }
  for (const [name, method] of Object.entries(definition.methods)) instance[name] = method.bind(instance)
  return { instance, definition, storage, sandbox }
}
const slots = [{ start: '2026-11-17T10:00:00+03:30', end: '2026-11-17T10:30:00+03:30' }]
function booking(axios) {
  const result = component('Index.vue', axios)
  Object.assign(result.instance, { duration: 30, visitTime: slots[0].start, callNumber: '9120000001', amountRial: 300000 })
  return result
}
test('booking submits duration, server slot and price quote, never authoritative amount or owner', async () => {
  const calls = []
  const { instance } = booking({ post: async (url, data) => calls.push({ url, data }), get: async () => ({ data: { slots, amount_rial: 300000 } }) })
  await instance.getVisit()
  assert.equal(calls[0].url, 'user-register-shift-using-author/')
  assert.deepEqual(Object.keys(calls[0].data).sort(), ['AuthorId', 'duration', 'number', 'quoted_amount_rial', 'request_key', 'visitTime'])
  assert.equal(calls[0].data.duration, 30)
  assert.equal(calls[0].data.AuthorId, 7)
  assert.equal(instance.success, true)
})
test('double click while saving makes only one POST', async () => {
  let release, count = 0
  const pending = new Promise(resolve => { release = resolve })
  const { instance } = booking({ post: () => { count++; return pending }, get: async () => ({ data: { slots } }) })
  const first = instance.getVisit()
  await instance.getVisit()
  assert.equal(count, 1)
  release(); await first
  assert.equal(instance.submitting, false)
})
test('network failure retains the same request key and selected inputs on retry', async () => {
  const keys = []
  const { instance } = booking({ post: async (url, data) => { keys.push(data.request_key); throw new Error('network') } })
  await instance.getVisit(); await instance.getVisit()
  assert.equal(keys[0], keys[1]); assert.equal(instance.visitTime, slots[0].start)
  assert.ok(instance.error); assert.equal(instance.success, false)
})
test('409 conflict refreshes available times and removes stale selection', async () => {
  let refreshed = false
  const { instance } = booking({ post: async () => { throw { response: { status: 409, data: { detail: 'رزرو شده' } } } },
    get: async () => { refreshed = true; return { data: { slots: [] } } } })
  await instance.getVisit()
  assert.ok(refreshed); assert.equal(instance.visitTime, ''); assert.ok(instance.error)
})
test('late availability response cannot overwrite changed duration', async () => {
  let resolveFirst
  const { instance } = booking({ get: url => url.endsWith('duration=30') ? new Promise(resolve => { resolveFirst = resolve }) : Promise.resolve({ data: { slots: [], amount_rial: 600000 } }) })
  const first = instance.loadSlots()
  instance.duration = 60
  await instance.loadSlots()
  resolveFirst({ data: { slots, amount_rial: 300000 } }); await first
  assert.equal(instance.amountRial, 600000); assert.equal(instance.slots.length, 0)
})
test('consultant cancellation uses scoped server action and refreshes list', async () => {
  const calls = []
  const { instance } = component('Show.vue', { post: async (url, data) => calls.push({ url, data }), get: async () => ({ data: [] }) })
  instance.selected = { id: 19, amount_rial: 500000 }
  await instance.cancelVisit()
  assert.equal(calls[0].url, 'author-shift/19/cancel/')
  assert.equal(Object.keys(calls[0].data).length, 0)
  assert.equal(instance.success, true); assert.equal(instance.selected, null)
})
test('failed cancellation preserves confirmation and never claims refund succeeded', async () => {
  const { instance } = component('Show.vue', { post: async () => { throw { response: { data: { detail: 'تماس شروع شده' } } } } })
  instance.selected = { id: 19 }
  await instance.cancelVisit()
  assert.equal(instance.success, false); assert.equal(instance.selected.id, 19)
  assert.ok(instance.error); assert.equal(instance.cancelling, null)
})
test('prices convert rial to toman and time labels use Tehran regardless of browser timezone', () => {
  assert.equal(helpers.toman(300000), Number(30000).toLocaleString('fa-IR'))
  assert.equal(helpers.timeLabel('2026-11-17T06:30:00Z'), new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(slots[0].start)))
  assert.match(helpers.requestKey(), /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/)
})

test('insufficient wallet sends the full price to Paystar and never a partial debit', async () => {
  const calls = []
  const result = booking({ post: async (url, data) => {
    calls.push({url, data})
    if (url === 'user-register-shift-using-author/') throw {response: {status: 400, data: {code: 'insufficient_funds'}}}
    if (url === 'transaction/') return {data: {id: 42}}
    return {data: {link: 'https://core.paystar.ir/api/pardakht/payment?token=test'}}
  } })
  result.instance.userId = 1
  await result.instance.getVisit()
  assert.equal(calls[1].data.amount, 300000)
  assert.equal(calls[1].data.userId, 1)
  assert.match(calls[1].data.authorLink, /^\/visits\/7\/name\?reservation_payment=/)
  assert.equal(calls[2].data.order_id, 42)
  assert.match(result.sandbox.redirect, /^https:\/\/core.paystar.ir\//)
  assert.equal(result.instance.success, false)
  assert.equal(result.storage.size, 1)
})
test('resuming after payment never opens a second payment when wallet is still insufficient', async () => {
  const calls = []
  const {instance} = booking({post: async url => {
    calls.push(url); throw {response: {status: 400, data: {code: 'insufficient_funds'}}}
  }})
  await instance.getVisit(false)
  assert.deepEqual(calls, ['user-register-shift-using-author/'])
  assert.ok(instance.error)
})
test('gateway creation retry reuses the same order', async () => {
  const calls = []
  const {instance} = booking({post: async url => {
    calls.push(url)
    if (url === 'user-register-shift-using-author/') throw {response: {status: 400, data: {code: 'insufficient_funds'}}}
    if (url === 'transaction/') return {data: {id: 42}}
    throw new Error('network')
  }})
  instance.userId = 1
  await instance.getVisit(); await instance.getVisit()
  assert.equal(calls.filter(url => url === 'transaction/').length, 1)
})

test('verified return restores the original UUID and completes the booking', async () => {
  const key = helpers.requestKey()
  let payload
  const result = component('Index.vue', {
    get: async url => ({data: url.includes('/me/') ? {id: 1, username: '9120000001'} :
      url === 'numbers/' ? [] : {slots, amount_rial: 300000}}),
    post: async (url, data) => { payload = data; return {data: {id: 9}} }
  })
  result.instance.$route.query.reservation_payment = key
  result.storage.set('reservation:' + key, JSON.stringify({key, userId: 1, authorId: 7,
    number: '9120000001', duration: 30, start: slots[0].start, amount: 300000, orderId: 42}))
  result.storage.set('reservation-verified:' + key, '42')
  await result.definition.mounted.call(result.instance)
  assert.equal(payload.request_key, key)
  assert.equal(payload.quoted_amount_rial, 300000)
  assert.equal(result.instance.success, true)
  assert.equal(result.storage.has('reservation:' + key), false)
})
test('unverified return or another account draft cannot submit a reservation', async () => {
  for (const [userId, verified] of [[1, false], [2, true]]) {
    let posts = 0
    const result = component('Index.vue', {
      get: async url => ({data: url.includes('/me/') ? {id: 1, username: '9120000001'} :
        url === 'numbers/' ? [] : {slots, amount_rial: 300000}}),
      post: async () => { posts++ }
    })
    const key = helpers.requestKey()
    result.instance.$route.query.reservation_payment = key
    result.storage.set('reservation:' + key, JSON.stringify({key, userId, authorId: 7, orderId: 42}))
    if (verified) result.storage.set('reservation-verified:' + key, '42')
    await result.definition.mounted.call(result.instance)
    assert.equal(posts, 0)
  }
})
test('reservation pages hide counterparty phone numbers', () => {
  const source = fs.readFileSync(path.join(__dirname, '../src/views/visit/Index.vue'), 'utf8')
  assert.equal((source.match(/class="col-lg-6"/g) || []).length, 4)
  assert.doesNotMatch(source, /consultant_number|consultantNumber/)
  assert.doesNotMatch(fs.readFileSync(path.join(__dirname, '../src/views/visit/Show.vue'), 'utf8'), /item\.number/)
})

test('a lost booking response after payment remains uncertain and retains its UUID', async () => {
  const {instance} = booking({post: async () => {throw new Error('network')}})
  await instance.getVisit(false)
  const key = instance.key
  assert.match(instance.error, /نتیجه ثبت رزرو مشخص نیست/)
  await instance.getVisit(false)
  assert.equal(instance.key, key)
})

test('consultant reservation identifies customer by name and never falls back to phone', () => {
  const {instance} = component('Show.vue', {})
  assert.equal(instance.customerName({customer_first_name: 'علی', customer_last_name: 'احمدی'}), 'علی احمدی')
  assert.equal(instance.customerName({customer_first_name: '', customer_last_name: 'احمدی'}), 'احمدی')
  assert.equal(instance.customerName({number: '9120000001'}), 'نام کاربر ثبت نشده')
})

test('successful booking stays successful when browser storage cleanup is blocked', async () => {
  let bookings = 0
  const result = booking({post: async () => { bookings++; return {data: {id: 9}} },
    get: async () => ({data: {slots: [], amount_rial: 300000}})})
  result.sandbox.sessionStorage.removeItem = () => { throw new Error('storage blocked') }
  await result.instance.getVisit()
  assert.equal(bookings, 1)
  assert.equal(result.instance.success, true)
  assert.equal(result.instance.error, '')
})
