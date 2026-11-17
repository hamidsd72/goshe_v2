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
  const sandbox = { module: { exports: {} }, require: () => helpers, axios, Intl, Math }
  vm.runInNewContext(descriptor.script.content.replace(/^import .+$/gm, '').replace('export default', 'module.exports ='), sandbox)
  const definition = sandbox.module.exports
  const instance = { ...definition.data(), $route: { params: { id: '7' } }, $store: { state: {} } }
  for (const [name, method] of Object.entries(definition.methods)) instance[name] = method.bind(instance)
  return { instance, definition }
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
