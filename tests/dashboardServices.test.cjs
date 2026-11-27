const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const { parse, compileTemplate } = require('@vue/compiler-sfc')

const source = fs.readFileSync(path.join(__dirname, '../src/views/users/Dashboard.vue'), 'utf8')
const { descriptor } = parse(source)

function fixture({ services = true, confirmed = true, patch } = {}) {
  const calls = [], confirmations = []
  const sandbox = {
    module: { exports: {} }, DatePicker: {}, NumberModal: {},
    require: () => require('../src/utils/apiTransport.cjs'),
    window: { confirm(message) { confirmations.push(message); return confirmed } },
    axios: { async patch(url, body) {
      calls.push({url, body})
      return patch ? patch(url, body) : {data: {services: body.services}}
    } },
  }
  vm.runInNewContext(descriptor.script.content.replace(/^import .+$/gm, '')
    .replace('export default', 'module.exports ='), sandbox)
  const component = sandbox.module.exports
  const page = {...component.data(), user: {id: 169}, doctor: [{services, older: 'unsaved bio'}]}
  page.toggleServices = component.methods.toggleServices.bind(page)
  return {page, calls, confirmations}
}

test('confirmed service toggle saves only services and updates the checkbox model in both directions', async () => {
  for (const services of [true, false]) {
    const f = fixture({services})
    await f.page.toggleServices()
    assert.equal(f.confirmations[0], `وضعیت نمایش ${services ? 'غیرفعال' : 'فعال'} میشود`)
    assert.equal(f.calls[0].url, '/createauthor/169/')
    assert.equal(JSON.stringify(f.calls[0].body), JSON.stringify({services: !services}))
    assert.equal(f.page.doctor[0].services, !services)
    assert.equal(f.page.doctor[0].older, 'unsaved bio')
    assert.equal(f.page.servicesSaving, false)
    assert.equal(f.page.servicesError, '')
  }
})

test('cancelling confirmation sends no request and leaves checkbox unchanged', async () => {
  const f = fixture({confirmed: false})
  await f.page.toggleServices()
  assert.equal(f.calls.length, 0)
  assert.equal(f.page.doctor[0].services, true)
})

test('server errors, network failure and malformed response preserve the original state', async () => {
  for (const patch of [
    async () => {throw {response: {status: 500, data: '<html>error</html>'}}},
    async () => {throw new Error('network')},
    async () => ({data: {}}),
  ]) {
    const f = fixture({patch})
    await f.page.toggleServices()
    assert.equal(f.page.doctor[0].services, true)
    assert.ok(f.page.servicesError)
    assert.doesNotMatch(f.page.servicesError, /<html>/)
    assert.equal(f.page.servicesSaving, false)
  }
})

test('double click makes one request and local state changes only after completion', async () => {
  let finish
  const f = fixture({patch: () => new Promise(resolve => {finish = resolve})})
  const pending = f.page.toggleServices()
  assert.equal(f.page.servicesSaving, true)
  assert.equal(f.page.doctor[0].services, true)
  await f.page.toggleServices()
  assert.equal(f.calls.length, 1)
  assert.equal(f.confirmations.length, 1)
  finish({data: {services: false}})
  await pending
  assert.equal(f.page.doctor[0].services, false)
  assert.equal(f.page.servicesSaving, false)
})

test('toggle reads the current checkbox value and respects returned server state', async () => {
  const f = fixture({patch: async () => ({data: {services: false}})})
  f.page.doctor[0].services = false
  await f.page.toggleServices()
  assert.equal(f.calls[0].body.services, true)
  assert.equal(f.page.doctor[0].services, false)
})

test('no consultant profile or user ID cannot submit a toggle', async () => {
  for (const doctor of [{}, []]) {
    const f = fixture()
    f.page.doctor = doctor
    await f.page.toggleServices()
    assert.equal(f.calls.length, 0)
    assert.equal(f.confirmations.length, 0)
  }
  const f = fixture()
  f.page.user = {}
  await f.page.toggleServices()
  assert.equal(f.calls.length, 0)
})

test('dashboard template compiles with the service button beside avatar upload', () => {
  const result = compileTemplate({source: descriptor.template.content, filename: 'Dashboard.vue', id: 'dashboard'})
  assert.deepEqual(result.errors, [])
})
