const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const { parse, compileTemplate } = require('@vue/compiler-sfc')
const helpers = require('../src/utils/reservations.cjs')

function page(get) {
  const filename = path.join(__dirname, '../src/views/visit/MyReservations.vue')
  const source = fs.readFileSync(filename, 'utf8')
  const { descriptor } = parse(source)
  const template = compileTemplate({ source: descriptor.template.content, filename, id: 'my-reservations' })
  assert.deepEqual(template.errors, [])
  const axios = new Proxy({ get }, {get(target, method) {
    assert.equal(method, 'get', 'The history page may only read the API')
    return target[method]
  }})
  const sandbox = { module: { exports: {} }, axios, require: () => helpers }
  vm.runInNewContext(descriptor.script.content.replace(/^import .+$/gm, '').replace('export default', 'module.exports ='), sandbox)
  const definition = sandbox.module.exports
  const instance = {...definition.data(), $store: {state: {runAnimation: true}}}
  for (const [name, fn] of Object.entries(definition.methods)) instance[name] = fn.bind(instance)
  return {instance, definition, source}
}

test('history reads the current-user endpoint without supplying a beneficiary', async () => {
  const urls = []
  const rows = [{id: 7, status: 'confirmed'}, {id: 6, status: 'cancelled', refunded_rial: 300000}]
  const {instance, definition} = page(async url => {urls.push(url); return {data: rows}})
  await definition.mounted.call(instance)
  assert.deepEqual(urls, ['user-register-shift-using-author/'])
  assert.deepEqual(instance.items, rows)
  assert.equal(instance.next, null)
  assert.equal(instance.loading, false)
  assert.equal(instance.$store.state.runAnimation, false)
})

test('paginated history appends the next page and stops at the end', async () => {
  const urls = []
  const next = 'https://example.test/api-backend/user-register-shift-using-author/?page=2'
  const {instance} = page(async url => {
    urls.push(url)
    return {data: urls.length === 1 ? {results: [{id: 2}], next} : {results: [{id: 1}], next: null}}
  })
  await instance.load()
  await instance.load(true)
  await instance.load(true)
  assert.deepEqual(urls, ['user-register-shift-using-author/', next])
  assert.deepEqual(Array.from(instance.items, item => item.id), [2, 1])
})

test('failed pagination keeps the loaded bookings and supports a read-only retry', async () => {
  let requests = 0
  const {instance} = page(async () => {
    requests++
    if (requests === 1) return {data: {results: [{id: 2}], next: '?page=2'}}
    if (requests === 2) throw {response: {data: {detail: 'خطای دریافت نوبت‌ها'}}}
    return {data: {results: [{id: 1}], next: null}}
  })
  await instance.load()
  await instance.load(true)
  assert.equal(instance.items.length, 1)
  assert.equal(instance.next, '?page=2')
  assert.equal(instance.error, 'خطای دریافت نوبت‌ها')
  await instance.load(true)
  assert.equal(instance.items.length, 2)
  assert.equal(instance.error, '')
})

test('empty history and initial errors finish loading without claiming success', async () => {
  for (const get of [async () => ({data: []}), async () => {throw new Error('network')}]) {
    const {instance, definition} = page(get)
    await definition.mounted.call(instance)
    assert.equal(instance.items.length, 0)
    assert.equal(instance.loading, false)
    assert.equal(instance.$store.state.runAnimation, false)
  }
  const {instance} = page(async () => ({data: '<html>Wrong upstream</html>'}))
  await instance.load()
  assert.ok(instance.error)
})

test('overlapping load clicks cannot duplicate history rows', async () => {
  let release, requests = 0
  const {instance} = page(() => {requests++; return new Promise(resolve => {release = resolve})})
  const loading = instance.load()
  await instance.load()
  assert.equal(requests, 1)
  release({data: [{id: 1}]})
  await loading
  assert.equal(instance.items.length, 1)
})

test('consultant display never falls back to a phone and the page has no booking mutations', () => {
  const {instance, source} = page(async () => ({data: []}))
  assert.equal(instance.consultantName({consultant_first_name: 'مریم', consultant_last_name: 'احمدی'}), 'مریم احمدی')
  assert.equal(instance.consultantName({consultant_first_name: '', consultant_last_name: 'احمدی'}), 'احمدی')
  assert.equal(instance.consultantName({consultant_number: '9120000002', username: '9120000002'}), 'نام مشاور ثبت نشده')
  assert.doesNotMatch(source, /consultant_number|username|axios\.(post|put|patch|delete)\b/)
  assert.equal(instance.toman(300000), Number(30000).toLocaleString('fa-IR'))
})

test('history route requires login and dashboard links are available to customers on desktop and mobile', () => {
  const router = fs.readFileSync(path.join(__dirname, '../src/router/index.js'), 'utf8')
  assert.match(router, /path: '\/my-reservations',[\s\S]*?component: MyReservations,[\s\S]*?meta: \{ loginRequired: true \}/)
  const dashboard = fs.readFileSync(path.join(__dirname, '../src/views/users/Dashboard.vue'), 'utf8')
  const links = [...dashboard.matchAll(/<router-link[^>]*to="\/my-reservations"[^>]*>/g)].map(match => match[0])
  assert.equal(links.length, 2)
  assert.ok(links.some(link => link.includes('d-lg-none')))
  assert.ok(links.every(link => !link.includes('v-if')))
})
