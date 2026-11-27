const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const { File } = require('node:buffer')
const { parse, compileTemplate } = require('@vue/compiler-sfc')
const { PROFILE_FIELDS, missingProfileFields, validateProfileCompletion } = require('../src/utils/consultantProfile.cjs')
const read = name => fs.readFileSync(path.join(__dirname, '../src', name), 'utf8')
const completeUser = () => ({ id: 7, first_name: 'آزمون', last_name: 'مشاور', birthDay: '1370/01/01',
  codeMelly: '0012345678', province: 'تهران', city: 'تهران', address: 'آدرس آزمایشی' })

function fixture(filename = 'views/authors/CompleteProfile.vue', handlers = {}) {
  const calls = [], routes = []
  const script = parse(read(filename)).descriptor.script.content
    .replace(/^import .+$/gm, '').replace('export default', 'module.exports =')
  const axios = {}
  for (const method of ['get', 'post', 'patch']) {
    axios[method] = async (url, body) => {
      calls.push({ method, url, body })
      if (handlers[method]) return handlers[method](url, body)
      if (method === 'patch') return { data: { id: 7, ...body } }
      if (method === 'post') return { data: { id: 10 } }
      if (url.startsWith('/my-user/')) return { data: { ...completeUser(), city: '' } }
      if (url.startsWith('/userauthor/')) return { data: { results: [{ id: 1 }] } }
      if (url === 'numbers/' || url === '/category/') return { data: { results: [] } }
      return { data: { id: 7, username: 'fixture', amount: 0, messageNotSee: 0 } }
    }
  }
  const sandbox = {
    module: { exports: {} }, DatePicker: {}, NumberModal: {}, axios, FormData,
    require: name => require('../src/' + name.replace(/^@\//, '')),
    localStorage: { setItem() {} }, console: { table() {} },
  }
  vm.runInNewContext(script, sandbox)
  const component = sandbox.module.exports
  const page = {
    ...component.data(), user: completeUser(), loading: false, ready: true,
    documentTitle: 'کارت ملی', documentFile: new File(['fixture'], 'identity.png', { type: 'image/png' }),
    $router: { replace: route => routes.push(route), push: route => routes.push(route) },
    $store: { state: {}, commit() {} },
  }
  for (const [key, method] of Object.entries(component.methods)) page[key] = method.bind(page)
  return { page, calls, routes, component }
}

test('all seven original warning conditions detect null, empty and whitespace-only fields', () => {
  assert.equal(missingProfileFields(completeUser()).length, 0)
  for (const field of PROFILE_FIELDS) {
    for (const value of [null, '', '   ']) {
      assert.equal(missingProfileFields({ ...completeUser(), [field.key]: value })[0].key, field.key)
    }
  }
})

test('validation normalizes national code and birth date digits and obeys backend lengths', () => {
  const result = validateProfileCompletion({ ...completeUser(), codeMelly: '۰۰۱۲۳۴۵۶۷۸', birthDay: '۱۳۷۰/۰۱/۰۱', city: ' تهران ' })
  assert.deepEqual(result.errors, [])
  assert.equal(result.values.codeMelly, '0012345678')
  assert.equal(result.values.birthDay, '1370/01/01')
  assert.equal(result.values.city, 'تهران')
  assert.equal(result.values.id, undefined)
  for (const field of PROFILE_FIELDS) {
    assert.ok(validateProfileCompletion({ ...completeUser(), [field.key]: '' }).errors.length)
    assert.ok(validateProfileCompletion({ ...completeUser(), [field.key]: 'x'.repeat(field.max + 1) }).errors.length)
  }
})

test('incomplete consultant redirects from dashboard for each original missing field', async () => {
  for (const field of PROFILE_FIELDS) {
    const f = fixture('views/users/Dashboard.vue', {
      get: async url => {
        if (url.startsWith('/my-user/')) return { data: { ...completeUser(), [field.key]: '' } }
        if (url.startsWith('/userauthor/')) return { data: { results: [{ id: 1 }] } }
        if (url === 'numbers/') return { data: { results: [] } }
        return { data: { id: 7 } }
      },
    })
    await f.component.mounted.call(f.page)
    assert.deepEqual(f.routes, ['/complete-profile'], field.key)
    assert.equal(f.calls.some(call => call.url.startsWith('document/')), false)
  }
})

test('complete consultants and ordinary users keep their dashboard without document checks', async () => {
  const shifts = Object.fromEntries(['oneDay', 'twoDay', 'treeDay', 'fourDay', 'fiveDay', 'sixDay', 'sevenDay'].map(day => [day, '08:00,18:00']))
  for (const consultant of [true, false]) {
    const f = fixture('views/users/Dashboard.vue', {
      get: async url => {
        if (url.startsWith('/my-user/')) return { data: consultant ? completeUser() : { ...completeUser(), city: '' } }
        if (url.startsWith('/userauthor/')) return { data: { results: consultant ? [{ id: 1, ...shifts }] : [] } }
        if (url === 'numbers/' || url === '/category/') return { data: { results: [] } }
        return { data: { id: 7 } }
      },
    })
    await f.component.mounted.call(f.page)
    assert.deepEqual(f.routes, [])
    assert.equal(f.calls.some(call => call.url.includes('document')), false)
  }
})

test('completion page loads existing profile and skips ordinary users or already complete profiles', async () => {
  const incomplete = fixture()
  await incomplete.page.loadProfile()
  assert.equal(incomplete.page.ready, true)
  assert.equal(incomplete.page.user.city, '')
  assert.equal(incomplete.page.loading, false)
  assert.deepEqual(incomplete.routes, [])
  for (const consultant of [false, true]) {
    const f = fixture(undefined, { get: async url => {
      if (url.startsWith('/my-user/')) return { data: completeUser() }
      if (url.startsWith('/userauthor/')) return { data: { results: consultant ? [{ id: 1 }] : [] } }
      return { data: { id: 7 } }
    } })
    f.page.ready = false
    await f.page.loadProfile()
    assert.deepEqual(f.routes, ['/dashboard'])
    assert.equal(f.page.ready, false)
  }
})

test('all fields, a document type and one image are required before making writes', async () => {
  for (const change of [page => { page.user.city = '' }, page => { page.user.codeMelly = '123' },
    page => { page.documentTitle = '' }, page => { page.documentFile = null },
    page => { page.documentFile = new File(['text'], 'not-image.txt', { type: 'text/plain' }) }]) {
    const f = fixture()
    change(f.page)
    await f.page.submit()
    assert.equal(f.calls.length, 0)
    assert.ok(f.page.errors.length)
  }
})

test('one successful image upload followed by the seven-field PATCH completes the profile', async () => {
  const f = fixture()
  await f.page.submit()
  assert.equal(f.calls.length, 2)
  assert.equal(f.calls[0].method, 'post')
  assert.equal(f.calls[0].url, 'document/')
  assert.equal(f.calls[0].body.get('userId'), '7')
  assert.equal(f.calls[0].body.get('title'), 'کارت ملی')
  assert.equal(f.calls[0].body.get('baner').name, 'identity.png')
  assert.equal(f.calls[1].url, '/my-user/7/')
  assert.equal(Object.keys(f.calls[1].body).length, 7)
  assert.equal(f.page.documentSent, true)
  assert.equal(f.page.saving, false)
  assert.deepEqual(f.routes, ['/dashboard'])
})

test('an upload failure never saves the profile or claims completion, and allows a retry', async () => {
  let fail = true
  const f = fixture(undefined, { post: async () => { if (fail) throw new Error('offline'); return { data: { id: 1 } } } })
  await f.page.submit()
  assert.equal(f.calls.filter(call => call.method === 'patch').length, 0)
  assert.equal(f.page.documentSent, false)
  assert.equal(f.page.saving, false)
  assert.ok(f.page.errors.length)
  assert.deepEqual(f.routes, [])
  fail = false
  await f.page.submit()
  assert.deepEqual(f.routes, ['/dashboard'])
})

test('profile save failure preserves the successful document and retries only the PATCH', async () => {
  let fail = true
  const f = fixture(undefined, { patch: async (url, body) => {
    if (fail) throw { response: { status: 400, data: { address: ['invalid'] } } }
    return { data: { id: 7, ...body } }
  } })
  await f.page.submit()
  assert.equal(f.page.documentSent, true)
  assert.equal(f.page.user.city, 'تهران')
  assert.ok(f.page.errors.length)
  assert.deepEqual(f.routes, [])
  fail = false
  await f.page.submit()
  assert.equal(f.calls.filter(call => call.method === 'post').length, 1)
  assert.equal(f.calls.filter(call => call.method === 'patch').length, 2)
  assert.deepEqual(f.routes, ['/dashboard'])
})

test('partial server response preserves inputs, does not redirect, and never uploads twice', async () => {
  const f = fixture(undefined, { patch: async () => ({ data: {} }) })
  await f.page.submit()
  await f.page.submit()
  assert.deepEqual(f.routes, [])
  assert.equal(f.page.user.id, 7)
  assert.equal(f.page.user.city, 'تهران')
  assert.equal(f.calls.filter(call => call.method === 'post').length, 1)
  assert.ok(f.page.errors.length)
})

test('double submit while uploading sends only one upload and one profile PATCH', async () => {
  let finish
  const f = fixture(undefined, { post: () => new Promise(resolve => { finish = resolve }) })
  const pending = f.page.submit()
  await f.page.submit()
  assert.equal(f.calls.length, 1)
  finish({ data: { id: 1 } })
  await pending
  assert.equal(f.calls.length, 2)
  assert.equal(f.page.saving, false)
})

test('loading errors remain visible and cancellng file selection is safe', async () => {
  const f = fixture(undefined, { get: async () => { throw new Error('offline') } })
  f.page.ready = false
  await f.page.loadProfile()
  assert.equal(f.page.loadFailed, true)
  assert.equal(f.page.loading, false)
  assert.equal(f.page.ready, false)
  assert.ok(f.page.errors.length)
  f.page.selectDocument({ target: { files: [] } })
  assert.equal(f.page.documentFile, null)
})

test('page route requires login and templates compile after removal of the unused modal/component', () => {
  const router = read('router/index.js')
  assert.match(router, /path: '\/complete-profile',[\s\S]*?meta: \{ loginRequired: true \}/)
  assert.equal(fs.existsSync(path.join(__dirname, '../src/components/User.vue')), false)
  const dashboard = read('views/users/Dashboard.vue')
  assert.doesNotMatch(dashboard, /id="duc"|#duc|checkName|sendDocuments|components\/User/)
  for (const filename of ['views/authors/CompleteProfile.vue', 'views/users/Dashboard.vue']) {
    const parsed = parse(read(filename))
    assert.deepEqual(parsed.errors, [])
    const compiled = compileTemplate({ source: parsed.descriptor.template.content, filename, id: filename })
    assert.deepEqual(compiled.errors, [])
  }
})
