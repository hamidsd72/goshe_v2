const oldAttributes = [
  'toggle', 'target', 'dismiss', 'parent', 'placement', 'trigger', 'content',
  'html', 'backdrop', 'keyboard', 'container', 'delay', 'offset',
]

const renamedClasses = {
  'border-left': 'border-start',
  'border-right': 'border-end',
  'rounded-left': 'rounded-start',
  'rounded-right': 'rounded-end',
  'dropdown-menu-right': 'dropdown-menu-end',
  'font-weight-bold': 'fw-bold',
  'font-weight-normal': 'fw-normal',
  'font-italic': 'fst-italic',
  'sr-only': 'visually-hidden',
  'no-gutters': 'g-0',
}

function utility(token) {
  if (renamedClasses[token]) return renamedClasses[token]
  const side = { left: 'start', right: 'end' }
  return token
    .replace(/^([mp])([lr])(?=-)/, (_, kind, direction) => kind + (direction === 'l' ? 's' : 'e'))
    .replace(/^((?:text|float)(?:-(?:sm|md|lg|xl|xxl))?)-(left|right)$/, (_, prefix, direction) => `${prefix}-${side[direction]}`)
    .replace(/^badge-(primary|secondary|success|danger|warning|info|light|dark)$/, 'text-bg-$1')
}

export function migrateBootstrapProps(type, props) {
  for (const attr of oldAttributes) {
    const previous = `data-${attr}`
    const current = `data-bs-${attr}`
    if (!Object.hasOwn(props, previous)) continue
    if (!Object.hasOwn(props, current)) props[current] = props[previous] === '' ? undefined : props[previous]
    delete props[previous]
  }
  if (!props.className) return
  const tokens = props.className.split(/\s+/)
  if (type === 'button' && tokens.includes('close')) props['aria-label'] ??= 'بستن'
  props.className = tokens.map(utility).join(' ')
}
