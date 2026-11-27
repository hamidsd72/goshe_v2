const test = require('node:test')
const assert = require('node:assert/strict')
const {
  validateAuthorUser, validateAuthorInformation, validateAuthorHours, authorApiErrors,
} = require('../src/utils/Author_validations.js')
const { fixture } = require('./helpers/authorFixture.cjs')

test('profile normalizes digits and preserves national-code leading zeros', () => {
  const { page } = fixture()
  const result = validateAuthorUser({ ...page.user, codeMelly: '۰۰۱۲۳۴۵۶۷۸', first_name: ' نام ' })
  assert.deepEqual(result.errors, [])
  assert.equal(result.values.codeMelly, '0012345678')
  assert.equal(result.values.first_name, 'نام')
  for (const value of ['123456', '12345678901', 'abcdefghij', '', null]) {
    assert.ok(validateAuthorUser({ ...page.user, codeMelly: value }).errors.length)
  }
})

test('profile requires valid names and a selected or existing image', () => {
  const { page } = fixture()
  for (const changes of [{ first_name: ' ' }, { last_name: 'x'.repeat(151) }, { avatar: '' }]) {
    assert.ok(validateAuthorUser({ ...page.user, ...changes }).errors.length)
  }
  const user = { ...page.user, avatar: '' }
  assert.equal(validateAuthorUser(user, { type: 'image/png' }).errors.length, 0)
  assert.ok(validateAuthorUser(user, { type: 'text/plain' }).errors.length)
})

test('text length boundaries match Django and reject the reproduced long-text failures', () => {
  const { page } = fixture()
  for (const [key, min, max] of [['certificate', 9, 50], ['older', 50, 2500]]) {
    for (const [length, valid] of [[min - 1, false], [min, true], [max, true], [max + 1, false]]) {
      const result = validateAuthorInformation({ ...page, [key]: 'x'.repeat(length) })
      assert.equal(result.errors.length === 0, valid, `${key}: ${length}`)
    }
  }
})

test('rates accept Persian/Arabic digits and properly grouped thousands as integers', () => {
  const { page } = fixture()
  for (const value of ['2,000', '۲٬۰۰۰', '٢٠٠٠', ' 2000 ', 2000]) {
    const result = validateAuthorInformation({ ...page, call_price: value, msg_price: '۵۰' })
    assert.deepEqual(result.errors, [])
    assert.equal(result.values.call_price, 2000)
    assert.equal(result.values.msg_price, 50)
  }
  for (const value of ['', 0, 1999, '2,00', '2.000', '-2000', 'Infinity', '2e3', 2147483648]) {
    assert.ok(validateAuthorInformation({ ...page, call_price: value }).errors.length, String(value))
  }
  assert.ok(validateAuthorInformation({ ...page, msg_price: 49 }).errors.length)
})

test('only the active visit type requires a price; hidden empty prices are sent as zero', () => {
  const { page } = fixture()
  for (const [type, hidden] of [['c', 'msg_price'], ['m', 'call_price']]) {
    const result = validateAuthorInformation({ ...page, visit_type: type, [hidden]: '' })
    assert.deepEqual(result.errors, [])
    assert.equal(result.values[hidden], 0)
  }
  assert.ok(validateAuthorInformation({ ...page, visit_type: 'invalid' }).errors.length)
})

test('category must exist and optional license must fit the backend integer field', () => {
  const { page } = fixture()
  for (const category of [[], [999], [null], ['oops'], null]) {
    assert.ok(validateAuthorInformation({ ...page, category }).errors.length)
  }
  for (const [uid, expected] of [['', 123456789], [null, 123456789], ['۱۲۳۴۵۶', 123456], [0, 0], [2147483647, 2147483647]]) {
    const result = validateAuthorInformation({ ...page, uid })
    assert.deepEqual(result.errors, [])
    assert.equal(result.values.uid, expected)
  }
  for (const uid of ['abc', '-1', '1.5', 2147483648]) {
    assert.ok(validateAuthorInformation({ ...page, uid }).errors.length)
  }
})

test('weekly hours reject empty, invalid, equal and reversed intervals', () => {
  const { page } = fixture()
  assert.deepEqual(validateAuthorHours(page).errors, [])
  for (const [start, end] of [['', '18:00'], ['24:00', '25:00'], ['08:00', '08:00'], ['18:00', '09:00']]) {
    assert.ok(validateAuthorHours({ ...page, onedayfirst: start, onedaylast: end }).errors.length)
  }
  assert.equal(validateAuthorHours({ ...page, onedayfirst: '۰۸:۰۰', onedaylast: '۱۸:۰۰' }).values.oneDay, '08:00,18:00')
})

test('final submission revalidates information and hours before making any API calls', async () => {
  for (const changes of [{ certificate: 'x'.repeat(51) }, { older: 'x'.repeat(2501) },
    { call_price: '2,00' }, { category: [999] }, { shaba: 'IR123' }, { onedaylast: '' }]) {
    const f = fixture()
    Object.assign(f.page, { acceptedTerms: true, first: true, second: true }, changes)
    await f.page.doAuthor()
    assert.equal(f.calls.length, 0)
    assert.equal(f.page.anime, false)
    assert.ok(f.page.error_a.length || f.page.shabaError || f.page.submitErrors.length)
  }
})

test('successful submission sends normalized data for all visit types and navigates after POST', async () => {
  for (const visit_type of ['m', 'c', 'b']) {
    const f = fixture()
    Object.assign(f.page, { acceptedTerms: true, visit_type, call_price: '۲٬۰۰۰', msg_price: '۵۰' })
    await f.page.doAuthor()
    const body = f.calls[1].body
    assert.equal(f.calls[1].url, '/createauthor/')
    assert.equal(body.userId, 7)
    assert.equal(body.call_price, visit_type === 'm' ? 0 : 2000)
    assert.equal(body.msg_price, visit_type === 'c' ? 0 : 50)
    assert.equal(body.oneDay, '08:00,08:01')
    assert.equal(body.level, undefined)
    assert.equal(body.visits, undefined)
    assert.deepEqual(f.routes, ['/dashboard'])
    assert.equal(f.alerts.length, 1)
    assert.equal(f.page.anime, false)
  }
})

test('network, auth and server failures are displayed, reset loading and allow a retry', async () => {
  for (const error of [new Error('Network Error'), { response: { status: 400, data: { certificate: ['too long'] } } },
    { response: { status: 500, data: '<html>secret</html>' } }, { response: { status: 401 } }]) {
    let fail = true
    const f = fixture({ post: async () => { if (fail) throw error; return { data: { id: 1 } } } })
    f.page.acceptedTerms = true
    await f.page.doAuthor()
    assert.ok(f.page.submitErrors.length)
    assert.equal(f.page.anime, false)
    assert.equal(f.routes.length, 0)
    assert.equal(f.alerts.length, 0)
    fail = false
    await f.page.doAuthor()
    assert.equal(f.page.submitErrors.length, 0)
    assert.deepEqual(f.routes, ['/dashboard'])
  }
  const f = fixture({ get: async () => { throw new Error('GET unavailable') } })
  f.page.acceptedTerms = true
  await f.page.doAuthor()
  assert.equal(f.calls.length, 1)
  assert.ok(f.page.submitErrors.length)
  assert.equal(f.page.anime, false)
  assert.doesNotMatch(authorApiErrors({ response: { status: 500, data: '<html>secret</html>' } }).join(''), /secret|html/)
})

test('double submit sends only one POST while the request is pending', async () => {
  let finish
  const f = fixture({ post: () => new Promise(resolve => { finish = resolve }) })
  f.page.acceptedTerms = true
  const pending = f.page.doAuthor()
  await new Promise(resolve => setImmediate(resolve))
  await f.page.doAuthor()
  assert.equal(f.calls.filter(call => call.method === 'post').length, 1)
  assert.equal(f.page.anime, true)
  finish({ data: { id: 1 } })
  await pending
  assert.equal(f.page.anime, false)
})

test('profile PATCH validates before sending and handles network and field errors', async () => {
  const invalid = fixture()
  invalid.page.user.codeMelly = '12345678901'
  await invalid.page.is_valid_user()
  assert.equal(invalid.calls.length, 0)
  for (const error of [new Error('offline'), { response: { status: 400, data: { avatar: ['invalid image'] } } }]) {
    const f = fixture({ patch: async () => { throw error } })
    await f.page.is_valid_user()
    assert.ok(f.page.error_user.length)
    assert.equal(f.page.first, false)
    assert.equal(f.page.anime, false)
  }
  const valid = fixture()
  valid.page.user.codeMelly = '۰۰۱۲۳۴۵۶۷۸'
  await valid.page.is_valid_user()
  assert.equal(valid.calls[0].body.get('codeMelly'), '0012345678')
  assert.equal(valid.page.first, true)
})

test('previous step updates visible stages and cancelled avatar selection is safe', () => {
  const { page } = fixture()
  page.first = page.second = true
  page.previousStep()
  assert.equal(page.second, false)
  assert.equal(page.first, true)
  page.previousStep()
  assert.equal(page.first, false)
  assert.doesNotThrow(() => page.setAvatar({ target: { files: [] } }))
})

test('initial loading handles paginated existing authors and transient network errors', async () => {
  const existing = fixture({ get: async url => ({ data: url.startsWith('/userauthor/') ? { results: [{ id: 1 }] } : { id: 7 } }) })
  await existing.page.loadForm()
  assert.deepEqual(existing.routes, ['/dashboard'])
  assert.equal(existing.page.loading, false)
  const failed = fixture({ get: async () => { throw new Error('offline') } })
  await failed.page.loadForm()
  assert.ok(failed.page.loadError.length)
  assert.equal(failed.page.loading, false)
  assert.equal(failed.page.$store.state.runAnimation, false)
  assert.deepEqual(failed.commits, [])
  const auth = fixture({ get: async () => { throw { response: { status: 401 } } } })
  await auth.page.loadForm()
  assert.deepEqual(auth.commits, ['logout'])
  assert.deepEqual(auth.routes, ['/login'])
})
