const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const source = fs.readFileSync(path.join(__dirname, '../../src/views/authors/Author.vue'), 'utf8')

function fixture(handlers = {}) {
  const calls = [], alerts = [], routes = [], commits = []
  const axios = {}
  for (const method of ['get', 'post', 'patch']) {
    axios[method] = async (url, body) => {
      calls.push({ method, url, body })
      if (handlers[method]) return handlers[method](url, body)
      return { data: { id: 7 } }
    }
  }
  const script = source.match(/<script>([\s\S]*?)<\/script>/)[1]
    .replace(/^import .+$/gm, '').replace('export default', 'module.exports =')
  const sandbox = {
    module: { exports: {} }, ConsultantRegistrationTerms: {}, axios, FormData,
    require: () => require('../../src/utils/Author_validations.js'),
    alert: message => alerts.push(message), console: { log() {} },
  }
  vm.runInNewContext(script, sandbox)
  const component = sandbox.module.exports
  const page = {
    ...component.data(), loading: false,
    user: { id: 7, first_name: 'نام', last_name: 'نام خانوادگی', codeMelly: '0012345678', avatar: 'avatar.png' },
    certificate: 'مدرک تحصیلی معتبر', older: 'زندگی‌نامه مشاور '.repeat(10),
    call_price: 2000, msg_price: 50, category: [1], cat: [{ id: 1 }],
    $router: { push: route => routes.push(route) },
    $store: { commit: value => commits.push(value), state: { runAnimation: true } },
  }
  Object.entries(component.methods).forEach(([name, method]) => { page[name] = method.bind(page) })
  return { page, calls, alerts, routes, commits }
}

module.exports = { fixture, source }
