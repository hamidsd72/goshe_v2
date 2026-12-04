const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

test('consultant card sends the account ID, not the Author record ID, and stores the API counters', async () => {
  const calls = []
  const source = fs.readFileSync(path.join(__dirname, '../src/components/ShowCategory.vue'), 'utf8')
  const script = source.match(/<script>([\s\S]*?)<\/script>/)[1]
    .replace(/^import .+$/gm, '').replace('export default', 'module.exports =')
  const response = { stars: 4, count: 8, calls: 3 }
  const sandbox = {
    module: { exports: {} }, Star: {},
    axios: { post(url, body) { calls.push({ url, body }); return Promise.resolve({ data: response }) } },
  }
  vm.runInNewContext(script, sandbox)
  const component = sandbox.module.exports
  const card = { ...component.data(), item: { id: 7, userId: { id: 101 } } }
  component.mounted.call(card)
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, 'countcomment/')
  assert.equal(calls[0].body.authorId, 101)
  assert.notEqual(calls[0].body.authorId, card.item.id)
  assert.deepEqual(card.counter, response)
})
