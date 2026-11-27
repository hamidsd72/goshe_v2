const test = require('node:test')
const assert = require('node:assert/strict')
const { fixture } = require('./helpers/authorFixture.cjs')
const { normalizeIranIban, isValidIranIban } = require('../src/utils/iranIban.cjs')
const valid = 'IR760140040004110176408212'

test('normalizes Persian and Arabic digits, spaces, prefix case and clipboard direction marks', () => {
  assert.equal(normalizeIranIban(' ir۷۶ ۰۱۴۰۰۴۰۰۰۴۱۱۰۱۷۶۴۰۸۲۱۲ '), valid)
  assert.equal(normalizeIranIban('٧٦٠١٤٠٠٤٠٠٠٤١١٠١٧٦٤٠٨٢١٢'), valid)
  assert.equal(normalizeIranIban('\u200e' + valid + '\u200f'), valid)
})

test('validates the same Iranian IBAN checksum as accounting', () => {
  assert.equal(isValidIranIban(valid), true)
  for (const value of ['', 'IR', valid.slice(0, -1), valid + '0', valid.replace('76', '00'), valid.replace('IR', 'GB'), valid + 'X']) {
    assert.equal(isValidIranIban(value), false)
  }
})

test('invalid letters and separators are retained for validation instead of silently discarded', () => {
  assert.equal(isValidIranIban('76-0140040004110176408212'), false)
  assert.equal(isValidIranIban('IRX760140040004110176408212'), false)
})

test('typing and pasting update the visible input and model to Latin IR format', () => {
  const { page } = fixture()
  const event = { target: { value: '۷۶۰۱۴۰۰۴۰۰۰۴۱۱۰۱۷۶۴۰۸۲۱۲' } }
  page.updateShaba(event)
  assert.equal(page.shaba, valid)
  assert.equal(event.target.value, valid)
})

test('invalid IBAN prevents final submission and returns to the information step', () => {
  const { page, calls } = fixture()
  page.acceptedTerms = true
  page.shaba = 'IR123'
  page.second = true
  page.doAuthor()
  assert.equal(calls.length, 0)
  assert.equal(page.second, false)
  assert.ok(page.shabaError)
  assert.equal(page.anime, false)
})

test('optional empty IBAN can be submitted as null', async () => {
  const { page, calls } = fixture()
  page.acceptedTerms = true
  page.doAuthor()
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(calls[1].body.shaba, null)
})

test('final API payload always contains normalized Latin IBAN', async () => {
  const { page, calls } = fixture()
  page.acceptedTerms = true
  page.shaba = 'ir۷۶۰۱۴۰۰۴۰۰۰۴۱۱۰۱۷۶۴۰۸۲۱۲'
  page.doAuthor()
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(calls[1].url, '/createauthor/')
  assert.equal(calls[1].body.shaba, valid)
})

test('information step rejects invalid IBAN and accepts a valid one', () => {
  const { page } = fixture()
  page.certificate = 'مدرک تحصیلی معتبر'
  page.older = 'زندگی‌نامه مشاور '.repeat(10)
  page.shaba = 'IR123'
  page.is_valid_a()
  assert.equal(page.second, false)
  page.shaba = valid
  page.is_valid_a()
  assert.equal(page.second, true)
})
