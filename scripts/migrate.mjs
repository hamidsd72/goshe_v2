// One-time migration tool. Generated modules render with React only.
import fs from 'node:fs'
import path from 'node:path'
import { parse as parseSfc, compileStyle } from '@vue/compiler-sfc'
import { parse as parseTemplate } from '@vue/compiler-dom'
import { parse } from '@babel/parser'
import traverseModule from '@babel/traverse'
import generateModule from '@babel/generator'
const traverse = traverseModule.default || traverseModule
const generate = generateModule.default || generateModule
const root = path.resolve(import.meta.dirname, '..')
const source = path.resolve(root, '../goshe_v2/src')
const target = path.join(root, 'src')
const json = JSON.stringify
const globals = new Set(('undefined NaN Infinity Math Number String Boolean Object Array Date JSON Set Map Intl URL URLSearchParams parseInt parseFloat isNaN console window document location localStorage sessionStorage FormData File Blob Promise RegExp Error encodeURIComponent decodeURIComponent $event require').split(' '))
globals.add('asset')
function rewrite(code, locals = [], statements = false) {
  if (!code?.trim()) return 'undefined'
  const tree = parse(`function expression(${locals.join(',')}) { ${statements ? code : `return (${code})`} }`)
  traverse(tree, {
    ThisExpression(p) { p.replaceWith({ type: 'Identifier', name: 'ctx' }) },
    ReferencedIdentifier(p) {
      const name = p.node.name
      if (name === 'ctx' || globals.has(name) || p.scope.hasBinding(name)) return
      p.replaceWith({ type: 'MemberExpression', object: { type: 'Identifier', name: 'ctx' }, property: { type: 'Identifier', name }, computed: false })
      p.skip()
    },
    // Assignment targets are not always ReferencedIdentifiers.
    AssignmentExpression(p) {
      if (p.node.left.type === 'Identifier' && !p.scope.hasBinding(p.node.left.name)) {
        p.node.left = { type: 'MemberExpression', object: { type: 'Identifier', name: 'ctx' }, property: p.node.left, computed: false }
      }
    },
    CallExpression(p) {
      if (p.node.callee.type === 'Identifier' && p.node.callee.name === 'require') p.node.callee.name = 'asset'
    },
  })
  const body = tree.program.body[0].body.body
  return statements ? body.map(n => generate(n).code).join('\n') : generate(body[0].argument).code
}
const attrNames = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', minlength: 'minLength', autocomplete: 'autoComplete', inputmode: 'inputMode', colspan: 'colSpan', rowspan: 'rowSpan', 'viewbox': 'viewBox', 'fill-rule': 'fillRule', 'clip-rule': 'clipRule', 'stroke-width': 'strokeWidth' }
const eventName = name => 'on' + ({ keyup: 'KeyUp', keydown: 'KeyDown', mouseover: 'MouseOver', mouseout: 'MouseOut', input: 'Input', change: 'Change', submit: 'Submit', click: 'Click', created: 'Created' }[name] || name[0].toUpperCase() + name.slice(1))
function compileTemplate(template, scopeId) {
  const errors = []
  const tree = parseTemplate(template, { onError: e => errors.push(e) })
  const dir = (n, key) => n.props?.find(p => p.type === 7 && p.name === key)
  const exp = d => d?.exp?.content || ''
  function children(nodes, locals) {
    const result = []
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      if (n.type === 3 || (n.type === 2 && !n.content.trim())) continue
      if (dir(n, 'else') || dir(n, 'else-if')) throw Error('Orphan conditional: ' + n.loc.source)
      if (dir(n, 'if') && !dir(n, 'for')) {
        const branches = [{ n, test: exp(dir(n, 'if')) }]
        let j = i + 1
        for (; j < nodes.length; j++) {
          const next = nodes[j]
          if (next.type === 3 || (next.type === 2 && !next.content.trim())) continue
          if (dir(next, 'else-if')) branches.push({ n: next, test: exp(dir(next, 'else-if')) })
          else if (dir(next, 'else')) { branches.push({ n: next }); j++; break }
          else break
        }
        i = j - 1
        result.push(branches.reduceRight((tail, b) => b.test ? `(${rewrite(b.test, locals)} ? ${node(b.n, locals, true)} : ${tail})` : node(b.n, locals, true), 'null'))
      } else result.push(node(n, locals))
    }
    return result
  }
  function node(n, locals, skipIf = false, skipFor = false) {
    if (n.type === 2) return json(n.content)
    if (n.type === 5) return `text(${rewrite(n.content.content, locals)})`
    if (n.type !== 1) return 'null'
    if (!skipFor && dir(n, 'for')) {
      const value = exp(dir(n, 'for'))
      const match = value.match(/^\s*(.*?)\s+(?:in|of)\s+([\s\S]+)$/)
      if (!match) throw Error('Invalid loop: ' + value)
      const names = match[1].replace(/^\(|\)$/g, '').split(',').map(s => s.trim())
      return `list(${rewrite(match[2], locals)}, (${names.join(',')}) => ${node(n, [...locals, ...names], false, true)})`
    }
    if (!skipIf && dir(n, 'if')) return `(${rewrite(exp(dir(n, 'if')), locals)} ? ${node(n, locals, true, true)} : null)`
    const component = !/^[a-z][a-z0-9]*$/.test(n.tag) || ['router-link', 'router-view', 'date-picker', 'font-awesome-icon'].includes(n.tag)
    // Invalid nested headings were accepted by the old templates; preserve their
    // typography using a div so React can produce valid HTML.
    const headingContainer = /^h[1-6]$/.test(n.tag) && /<h[1-6][\s>]/.test(n.loc.source.slice(n.loc.source.indexOf('>')+1))
    const tag = n.tag === 'template' ? 'React.Fragment' : component ? `resolve(options, ${json(n.tag)})` : json(headingContainer ? 'div' : n.tag === 'h7' ? 'span' : n.tag)
    const props = new Map(), events = new Map()
    let html = null, model = null
    const add = (k, v) => props.set(k, v)
    for (const p of n.props) {
      if (p.type === 6) {
        if (p.name === 'ref') add('ref', `element => { ctx.$refs[${json(p.value.content)}] = element }`)
        else if (/^on[a-z]+$/.test(p.name)) {
          const handler = rewrite(p.value.content, [...locals, '$event'], true)
          add(eventName(p.name.slice(2)), `$event => { if ((() => {${handler}})() === false) $event.preventDefault() }`)
        }
        else add(attrNames[p.name] || p.name, json(p.value?.content ?? true))
      } else if (p.name === 'bind') {
        if (!p.arg?.isStatic) throw Error('Unsupported dynamic binding')
        const key = attrNames[p.arg.content] || p.arg.content
        const value = rewrite(exp(p), locals)
        if (props.has(key) && key === 'className') add(key, `classes([${props.get(key)}, ${value}])`)
        else if (props.has(key) && key === 'style') add(key, `({...style(${props.get(key)}), ...style(${value})})`)
        else add(key, value)
      } else if (p.name === 'on') {
        const key = eventName(p.arg.content)
        const expression = exp(p)
        const isReference = /^[\w$.]+$/.test(expression)
        let handler = isReference ? `${rewrite(expression, locals)}?.($event)` : rewrite(expression, [...locals, '$event'], true)
        const mods = p.modifiers.map(m => m.content || m)
        if (mods.includes('prevent')) handler = '$event.preventDefault();' + handler
        if (mods.includes('stop')) handler = '$event.stopPropagation();' + handler
        if (mods.includes('self')) handler = 'if ($event.target !== $event.currentTarget) return;' + handler
        events.set(key, handler)
      } else if (p.name === 'model') model = p
      else if (p.name === 'html') html = rewrite(exp(p), locals)
      else if (!['if', 'else', 'else-if', 'for', 'show', 'slot'].includes(p.name)) throw Error('Unsupported directive: ' + p.name)
    }
    if (model) {
      const read = rewrite(exp(model), locals)
      const write = rewrite(`${exp(model)} = $eventValue`, [...locals, '$eventValue'], true)
      const inputType = props.get('type') || '"text"'
      add('__model', `{value: ${read}, set: ($eventValue) => {${write}}, number: ${model.modifiers.some(m => (m.content || m) === 'number')}}`)
      add('__inputType', inputType)
    }
    if (dir(n, 'show')) add('__show', rewrite(exp(dir(n, 'show')), locals))
    if (html !== null) add('dangerouslySetInnerHTML', `{__html: ${html} ?? ''}`)
    if (scopeId && n.tag !== 'template') add(scopeId, '""')
    for (const [k,v] of events) add(k, `(${v.includes('$event') ? '$event' : ''}) => {${v}}`)
    if (headingContainer) add('className', `classes([${props.get('className') || '""'}, ${json(n.tag)}])`)
    const body = html !== null ? [] : children(n.children, locals)
    return `element(${tag}, {${[...props].map(([k,v]) => `${json(k)}: ${v}`).join(',')}}, ${component}, ${body.length ? body.join(',') : ''})`.replace(/, \)$/, ')')
  }
  return { code: `React.createElement(React.Fragment, null, ${children(tree.children, []).join(',')})`, errors: errors.map(e => e.message) }
}
function convertModule(code, file, isUtility = false) {
  const ast = parse(code, { sourceType: 'module' })
  const imports = []
  let utilityExports = []
  traverse(ast, {
    ImportDeclaration(p) {
      let value = p.node.source.value
      if (value.includes('vue3-carousel')) { p.remove(); return }
      if (value === 'vue3-persian-datetime-picker') value = '@/migration/DatePicker.jsx'
      p.node.source.value = value.replace(/\.vue$/, '.jsx').replace(/\.cjs$/, '.js')
    },
    VariableDeclaration(p) {
      if (!p.parentPath.isProgram()) return
      for (const d of p.node.declarations) {
        if (d.init?.type === 'CallExpression' && d.init.callee.name === 'require') {
          const dep = d.init.arguments[0].value?.replace(/\.cjs$/, '.js')
          if (!dep) throw Error('Dynamic script require in ' + file)
          imports.push(`import ${generate(d.id).code} from ${json(dep)};`)
          p.remove()
        }
      }
    },
    CallExpression(p) {
      if (p.node.callee.name === 'require' && p.node.arguments[0]?.value?.startsWith('@/assets/')) {
        p.node.callee.name = 'asset'
      }
      if (p.node.callee.type === 'MemberExpression' && p.node.callee.object.name === 'console') {
        p.replaceWith({type: 'UnaryExpression', operator:'void', prefix:true, argument: {type:'NumericLiteral', value:0}})
        return
      }
      if (p.node.callee.name === 'setTimeout' || p.node.callee.name === 'setInterval') {
        p.node.callee = { type:'MemberExpression', object: {type:'ThisExpression'}, property:{type:'Identifier', name:p.node.callee.name === 'setTimeout' ? '$timeout' : '$interval'}, computed:false }
      }
    },
    AssignmentExpression(p) {
      if (isUtility && generate(p.node.left).code === 'module.exports') {
        utilityExports = p.node.right.properties.map(p => p.key.name)
        p.parentPath.replaceWith({type:'ExportDefaultDeclaration', declaration:p.node.right})
      }
    },
    ExportDefaultDeclaration(p) {
      if (!isUtility) p.replaceWith({type:'VariableDeclaration', kind:'const', declarations:[{type:'VariableDeclarator',id:{type:'Identifier',name:'options'},init:p.node.declaration}]})
    },
  })
  // Destructuring imports need named imports, not object pattern default imports.
  const header = imports.map(s => s.replace(/^import \{([\s\S]+?)\} from/, 'import {$1} from')).join('\n')
  return header + '\n' + generate(ast, {comments:false}).code + (utilityExports.length ? `\nexport {${utilityExports.join(',')}};\n` : '')
}
const inventory = []
function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (entry.name.endsWith('.vue')) {
      const relative = path.relative(source, full)
      const {descriptor} = parseSfc(fs.readFileSync(full, 'utf8'))
      const filename = path.join(target, relative.replace(/\.vue$/, '.jsx'))
      fs.mkdirSync(path.dirname(filename), {recursive:true})
      const scopeId = descriptor.styles.some(s => s.scoped) ? 'data-m-' + Buffer.from(relative).toString('hex').slice(-14) : null
      const compiled = compileTemplate(descriptor.template.content.replace('<td></td>', '<span></span>'), scopeId)
      const script = convertModule(descriptor.script?.content || 'export default {}', full)
        .replaceAll('[data-dismiss=modal]', '[data-bs-dismiss=modal]')
      const generated = `// Migrated from ${relative}. React rendering; legacy behavior retained for phase one.\nimport React from 'react';\nimport {usePage, element, text, list, classes, style, resolve, asset, inheritAttrs} from '@/migration/runtime.jsx';\n${descriptor.styles.length ? `import ${json('@/styles/' + relative.replaceAll('/', '_').replace('.vue', '.css'))};` : ''}\n${script}\nexport { options };\nexport default function Page(props) {\n const ctx = usePage(options, props);\n return inheritAttrs(${compiled.code}, props, options);\n}\n`
      const generatedAst = parse(generated, {sourceType:'module'})
      // Prune unused migration helpers from each generated page.
      traverse(generatedAst, { Program(p) { p.scope.crawl(); for (const binding of Object.values(p.scope.bindings)) { if (binding.path.isImportSpecifier() && !binding.referenced) binding.path.remove() } } })
      fs.writeFileSync(filename, generate(generatedAst).code + '\n')
      for (const [i,s] of descriptor.styles.entries()) {
        const result = compileStyle({source:s.content, filename:full, id:scopeId || '', scoped:!!s.scoped})
        if (result.errors.length) throw result.errors[0]
        const css = result.code.replace(/@\/assets\//g, '../assets/').replace(/\.\/assets\//g, '../assets/').replace(/#app\b/g, '#root').replace(/(\.ring\s+)td/g, '$1span')
        const cssfile = path.join(target, 'styles', relative.replaceAll('/', '_').replace('.vue', '.css'))
        fs.mkdirSync(path.dirname(cssfile),{recursive:true})
        fs.writeFileSync(cssfile, (i ? fs.readFileSync(cssfile,'utf8') : '') + css)
      }
      inventory.push({source:relative, target:path.relative(target,filename), parseWarnings:compiled.errors})
    }
  }
}
walk(source)
fs.cpSync(path.join(source,'assets'),path.join(target,'assets'),{recursive:true})
for (const name of fs.readdirSync(path.join(source,'utils'))) {
  if (!/\.(cjs|js)$/.test(name)) continue
  fs.mkdirSync(path.join(target,'utils'), {recursive:true})
  fs.writeFileSync(path.join(target,'utils',name.replace('.cjs','.js')), convertModule(fs.readFileSync(path.join(source,'utils',name),'utf8'),name,true))
}
const routesAst = parse(fs.readFileSync(path.join(source,'router/index.js'),'utf8'),{sourceType:'module'})
let routeImports = [], routeCode
traverse(routesAst, {
 ImportDeclaration(p) { if (p.node.source.value.endsWith('.vue')) { p.node.source.value = p.node.source.value.replace('../views/','@/views/').replace('.vue','.jsx'); routeImports.push(generate(p.node).code) } },
 VariableDeclarator(p) { if(p.node.id.name === 'routes') routeCode = generate(p.node.init,{comments:false}).code }
})
const extraPages = [
  ['LegacyHome', 'Home', '/home', 'LegacyHome'],
  ['Blog', 'posts/Blog', '/blog', 'Blog'],
  ['ShowBlog', 'posts/ShowBlog', '/blog/:id/:slug', 'ShowBlog'],
]
routeImports.push(...extraPages.map(([id,file]) => `import ${id} from '@/views/${file}.jsx';`))
const extraRoutes = extraPages.map(([id,,path,name]) => `{path:${json(path)},name:${json(name)},component:${id}${id === 'AddPost' ? ',meta:{loginRequired:true}' : ''}}`).join(',')
fs.writeFileSync(path.join(target,'app/routes.js'),routeImports.join('\n') + '\nexport const routes = [...' + routeCode + ',' + extraRoutes + '];\n')
fs.writeFileSync(path.join(root,'migration-inventory.json'),json(inventory,null,2)+'\n')
console.log(`Migrated ${inventory.length} React modules, utilities, assets, styles and route definitions.`)
