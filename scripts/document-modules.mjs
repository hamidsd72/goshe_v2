import { readFileSync, writeFileSync } from 'node:fs'
import { parse } from '@babel/parser'
import { generate } from '@babel/generator'
import { default as traverseModule } from '@babel/traverse'

const traverse = traverseModule.default ?? traverseModule

const inventory = JSON.parse(readFileSync(new URL('../migration-inventory.json', import.meta.url), 'utf8'))
const read = path => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8')
const parseModule = path => parse(read(path), { sourceType: 'module', plugins: ['jsx'] })
const name = property => property.key?.name ?? property.key?.value
const properties = node => node?.properties ?? []
const field = (node, key) => properties(node).find(property => name(property) === key)
const code = value => `\`${value}\``
const items = values => values.length ? values.map(code).join('، ') : '—'
const headings = ['چرخهٔ عمر و دادهٔ اولیه', 'متدها', 'مقادیر محاسبه‌شده', 'Watchers', 'Props و اجزای فرزند']
const lines = ['# فهرست صفحات، مسیرها و متدها', '',
  'این مرجع با `node scripts/document-modules.mjs` از کد React و فهرست مهاجرت ساخته می‌شود. نام‌ها مطابق کد هستند.', '',
  '## مسیرها', '', '| مسیر | صفحه | دسترسی | نام مستعار |', '| --- | --- | --- | --- |']
const routeNodes = parseModule('app/routes.js').program.body.find(node => node.type === 'ExportNamedDeclaration').declaration.declarations[0].init.elements
for (const route of routeNodes.flatMap(node => node.type === 'SpreadElement' ? node.argument.elements : [node])) {
  const get = key => field(route, key)?.value
  const access = field(get('meta'), 'loginRequired')?.value.value ? 'ورود لازم است' : field(get('meta'), 'loginRedirect')?.value.value ? 'کاربر واردشده به داشبورد می‌رود' : 'عمومی'
  lines.push(`| ${code(get('path').value)} | ${code(get('name').value)} | ${access} | ${get('alias') ? code(get('alias').value) : '—'} |`)
}
lines.push('', '## ماژول‌های منتقل‌شده')
for (const entry of inventory) {
  const module = parseModule(entry.target)
  const options = module.program.body.flatMap(node => node.declarations ?? []).find(node => node.id.name === 'options')?.init
  if (!options) throw Error(`Missing options in ${entry.target}`)
  const optionNames = key => properties(field(options, key)?.value).map(name)
  const hooks = ['data','created','mounted','beforeUnmount','unmounted','date'].filter(key => field(options, key))
  const methods = properties(field(options, 'methods')?.value).map(method => {
    const fn = method.value ?? method
    const parameters = (fn.params ?? []).map(parameter => generate(parameter, { compact: true }).code)
    return `${name(method)}(${parameters.join(', ')})`
  })
  const related = [...optionNames('props'), ...optionNames('components')]
  const values = [hooks, methods, optionNames('computed'), optionNames('watch'), related]
  const link = `../src/${entry.target}`
  lines.push('', `### ${entry.target}`, '', `مبدأ \`${entry.source}\` و [پیاده‌سازی React](${link}).`, '')
  values.forEach((value, index) => { if (value.length) lines.push(`- ${headings[index]} — ${items(value)}`) })
  if (values.every(value => !value.length)) lines.push('محتوای ثابت یا نمایش ساده.')
  const requests = new Set()
  traverse(module, { CallExpression({ node }) {
    const { callee, arguments: args } = node
    if (callee.type !== 'MemberExpression' || callee.object.name !== 'axios' || !args[0]) return
    const endpoint = generate(args[0], { compact: true }).code.replace(/^['"`]|['"`]$/g, '')
    requests.add(`${callee.property.name.toUpperCase()} ${endpoint}`)
  } })
  if (requests.size) lines.push(`- درخواست‌های Axios — ${items([...requests])}`)
}
writeFileSync(new URL('../docs/MODULES.fa.md', import.meta.url), `${lines.join('\n')}\n`)
