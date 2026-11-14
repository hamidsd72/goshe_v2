const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const { parse, compileTemplate } = require('@vue/compiler-sfc')
const read = file => fs.readFileSync(path.join(__dirname, '../src', file), 'utf8')
const source = read('components/NumberModal.vue')

function fixture(post = () => Promise.resolve()) {
  const calls = [], events = []
  let closed = 0
  const script = parse(source).descriptor.script.content
    .replace(/^import .+$/gm, '').replace('export default', 'module.exports =')
  const sandbox = { module: { exports: {} }, axios: { post(url, body) { calls.push({ url, body }); return post() } } }
  vm.runInNewContext(script, sandbox)
  const component = sandbox.module.exports
  const modal = { ...component.data(), userId: 7,
    $emit: event => events.push(event), $refs: { close: { click() { closed++ } } } }
  modal.submit = component.methods.submit.bind(modal)
  return { modal, calls, events, closed: () => closed }
}

test('missing or invalid phone/title cannot submit', async () => {
  const { modal, calls } = fixture()
  for (const [number, subject] of [['', 'Home'], ['211234567', 'Home'], ['21123456789', 'Home'], ['abcdefghij', 'Home'], ['2112345678', 'Hi']]) {
    Object.assign(modal, { number, subject })
    await modal.submit()
    assert.ok(modal.error)
  }
  assert.equal(calls.length, 0)
})

test('mobile and landline preserve the full number in the create request', async () => {
  for (const number of ['9120000001', '2112345678']) {
    const { modal, calls, events, closed } = fixture()
    Object.assign(modal, { number, subject: 'Home' })
    await modal.submit()
    assert.equal(calls[0].url, 'numbers/')
    assert.deepEqual(JSON.parse(JSON.stringify(calls[0].body)), { userId: 7, number, subject: 'Home' })
    assert.deepEqual(events, ['created'])
    assert.equal(closed(), 1)
    assert.equal(modal.number, '')
    assert.equal(modal.saving, false)
  }
})

test('failure preserves input, displays error and permits retry without closing', async () => {
  const { modal, events, closed } = fixture(() => Promise.reject(new Error('network')))
  Object.assign(modal, { number: '2112345678', subject: 'Home' })
  await modal.submit()
  assert.ok(modal.error)
  assert.equal(modal.number, '2112345678')
  assert.equal(modal.saving, false)
  assert.equal(closed(), 0)
  assert.deepEqual(events, [])
})

test('repeated clicks while saving make only one request', async () => {
  let resolve
  const { modal, calls } = fixture(() => new Promise(done => { resolve = done }))
  Object.assign(modal, { number: '2112345678', subject: 'Home' })
  const pending = modal.submit()
  await modal.submit()
  assert.equal(calls.length, 1)
  resolve()
  await pending
})

test('both parents use the shared modal and all three Vue templates compile', () => {
  for (const file of ['components/User.vue', 'views/users/Dashboard.vue', 'components/NumberModal.vue']) {
    const text = read(file)
    if (!file.endsWith('NumberModal.vue')) {
      assert.match(text, /<NumberModal :user-id="user.id" @created="refreshNumbers"/)
      assert.doesNotMatch(text, /id="numberModal"|numberCreate\(\)/)
    }
    const { descriptor } = parse(text)
    const compiled = compileTemplate({ source: descriptor.template.content, filename: file, id: file })
    assert.deepEqual(compiled.errors, [])
  }
})
