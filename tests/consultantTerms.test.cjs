const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const { parse, compileTemplate } = require('@vue/compiler-sfc')

const pageSource = fs.readFileSync(path.join(__dirname, '../src/views/authors/Author.vue'), 'utf8')
const termsSource = fs.readFileSync(path.join(__dirname, '../src/components/ConsultantRegistrationTerms.vue'), 'utf8')

function fixture() {
  const calls = []
  const script = pageSource.match(/<script>([\s\S]*?)<\/script>/)[1]
    .replace(/^import .+$/gm, '').replace('export default', 'module.exports =')
  const sandbox = {
    module: { exports: {} }, ConsultantRegistrationTerms: {},
    require: () => require('../src/utils/iranIban.cjs'),
    axios: {
      get(url) { calls.push({ method: 'get', url }); return Promise.resolve({ data: { id: 7 } }) },
      post(url, body) { calls.push({ method: 'post', url, body }); return Promise.resolve({ data: {} }) },
    },
    alert() {}, console: { log() {} },
  }
  vm.runInNewContext(script, sandbox)
  const component = sandbox.module.exports
  const page = { ...component.data(), $router: { push() {} } }
  Object.entries(component.methods).forEach(([name, method]) => { page[name] = method.bind(page) })
  return { page, calls }
}

test('terms start unchecked and submission without consent makes no API calls', () => {
  const { page, calls } = fixture()
  assert.equal(page.acceptedTerms, false)
  page.doAuthor()
  assert.equal(calls.length, 0)
  assert.ok(page.termsError)
  assert.equal(page.anime, false)
})

test('consent allows the existing registration request and preserves its API payload', async () => {
  const { page, calls } = fixture()
  page.acceptedTerms = true
  page.doAuthor()
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(calls[0].url, '/api/auth/users/me/')
  assert.equal(calls[1].url, '/createauthor/')
  assert.equal(calls[1].body.userId, 7)
  assert.equal(calls[1].body.shaba, null)
  assert.equal(page.termsError, '')
  assert.equal(page.anime, false)
  // No claim that the backend stores a legal acceptance record.
  assert.equal(calls[1].body.acceptedTerms, undefined)
})

test('revoking consent blocks subsequent submission even after prior acceptance', () => {
  const { page, calls } = fixture()
  page.acceptedTerms = true
  page.acceptedTerms = false
  page.doAuthor()
  assert.equal(calls.length, 0)
})

test('consent does not bypass the existing IBAN validation', () => {
  const { page, calls } = fixture()
  page.acceptedTerms = true
  page.shaba = 'IR123'
  page.second = true
  page.doAuthor()
  assert.equal(calls.length, 0)
  assert.ok(page.shabaError)
  assert.equal(page.second, false)
})

test('terms opener and checkbox are independent, accessible and linked to the modal', () => {
  assert.match(pageSource, /type="button"[^>]*data-toggle="modal"[^>]*data-target="#consultant-registration-terms"/)
  assert.match(pageSource, /type="checkbox"[^>]*v-model="acceptedTerms"/)
  assert.match(pageSource, /label for="consultant-terms-accepted"/)
  assert.match(pageSource, /:disabled="!acceptedTerms"/)
  assert.match(pageSource, /<ConsultantRegistrationTerms\s*\/>/)
  assert.match(termsSource, /id="consultant-registration-terms"[^>]*role="dialog"/)
  assert.match(termsSource, /modal-dialog-scrollable/)
  assert.match(termsSource, /dir="rtl"/)
  assert.equal((termsSource.match(/data-dismiss="modal"/g) || []).length, 2)
  assert.doesNotMatch(termsSource, /acceptedTerms|\$emit|v-html|axios/)
})

test('contract includes all fourteen articles, numbered clauses, signatures and attachments', () => {
  const digits = ['۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹', '۱۰', '۱۱', '۱۲', '۱۳', '۱۴']
  assert.equal((termsSource.match(/<h3>/g) || []).length, 14)
  digits.forEach(article => assert.match(termsSource, new RegExp(`<h3>ماده ${article} ـ`)))
  const clauses = { '۱': 2, '۳': 5, '۴': 5, '۵': 6, '۶': 9, '۷': 6, '۸': 5, '۹': 4, '۱۰': 6, '۱۲': 4 }
  for (const [article, count] of Object.entries(clauses)) {
    for (let i = 1; i <= count; i++) assert.ok(termsSource.includes(`<p>${article}-${digits[i - 1]}.`))
  }
  for (const text of ['امضای مجموعه:', 'امضای مشاور:', 'پیوست شماره ۱:', 'پیوست شماره ۲:', 'پیوست شماره ۳:']) {
    assert.ok(termsSource.includes(text))
  }
})

test('Vue compiler accepts both the registration form and contract modal templates', () => {
  for (const [filename, source] of [['Author.vue', pageSource], ['ConsultantRegistrationTerms.vue', termsSource]]) {
    const parsed = parse(source)
    assert.equal(parsed.errors.length, 0, filename)
    const compiled = compileTemplate({ source: parsed.descriptor.template.content, filename, id: 'terms-test' })
    assert.deepEqual(compiled.errors, [], filename)
  }
})
