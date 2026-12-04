import React from 'react'
import axios from 'axios'
import $ from 'jquery'
import bootstrap from 'bootstrap/dist/js/bootstrap.bundle.js'
import { test, expect, vi } from 'vitest'
import { act, render, fireEvent } from '@testing-library/react'
import { element, usePage } from '@/migration/runtime'
import { configureRouter, router, routeHref } from '@/app/router'
import { routes } from '@/app/routes'
import { store } from '@/app/store'
import Conversation from '@/views/users/ShowConnection'
import DatePicker from '@/migration/DatePicker'
import NumberModal from '@/components/NumberModal'
import { installFixtures } from './fixtures'
const flush=()=>act(async()=>{for(let i=0;i<20;i++) await Promise.resolve()})
test('model bridge retains numeric checkbox values when selecting and deselecting', async()=>{
  const set=vi.fn()
  const view=render(element('input',{type:'checkbox',value:2,__inputType:'checkbox',__model:{value:[],set}},false))
  fireEvent.click(view.getByRole('checkbox'));expect(set).toHaveBeenLastCalledWith([2])
  view.rerender(element('input',{type:'checkbox',value:2,__inputType:'checkbox',__model:{value:[2],set}},false))
  fireEvent.click(view.getByRole('checkbox'));expect(set).toHaveBeenLastCalledWith([])
})
test('multiple selects retain numeric IDs expected by Django',()=>{
  const set=vi.fn()
  const view=render(element('select',{multiple:true,__model:{value:[],set}},false,
    element('option',{value:2},false,'مشاور')))
  const select=view.getByRole('listbox');select.options[0].selected=true;fireEvent.change(select)
  expect(set).toHaveBeenCalledWith([2])
})
test('time picker emits backend HH:mm values',()=>{
  const set=vi.fn();const view=render(<DatePicker type="time" modelValue="08:00" onModelChange={set}/>)
  fireEvent.change(view.container.querySelector('input'),{target:{value:'19:30'}})
  expect(set).toHaveBeenCalledWith('19:30')
})
test('legacy icon markup renders through React SVG without DOM mutation',()=>{
  const view=render(element('i',{className:'fa-solid fa-user'},false))
  expect(view.container.querySelector('svg')).toHaveAttribute('data-icon','user')
})
test('nested state mutations trigger React rendering',async()=>{
  const options={data(){return {user:{name:'قبل'}}}}
  function Page(){const ctx=usePage(options,{});return <button onClick={()=>{ctx.user.name='بعد'}}>{ctx.user.name}</button>}
  const view=render(<Page/>);fireEvent.click(view.getByRole('button'));await flush()
  expect(view.getByRole('button')).toHaveTextContent('بعد')
})
test('leaving the conversation cancels polling timers',async()=>{
  vi.useFakeTimers({toFake:['setTimeout','clearTimeout']})
  try{
    installFixtures();localStorage.setItem('token','test-token');store.commit('onStarted')
    history.replaceState(null,'','/showconnection/2/1');configureRouter(routes)
    const view=render(<Conversation/>);await flush()
    view.unmount();axios.get.mockClear()
    await act(async()=>{vi.advanceTimersByTime(60000)});await flush()
    expect(axios.get).not.toHaveBeenCalled()
  }finally{vi.useRealTimers()}
})
test('named route links encode Persian names and preserve route parameters',async()=>{
  configureRouter(routes)
  const href=routeHref({name:'Profile',params:{id:2,fullname:'نام مشاور'}})
  expect(href).toBe('/profile/2/'+encodeURIComponent('نام مشاور'))
  await act(async()=>{await router.push(href)})
  expect(router.snapshot().params.fullname).toBe('نام مشاور')
})
test('router refuses external navigation destinations',async()=>{
  await expect(router.push('https://evil.example/')).rejects.toThrow('Invalid internal route')
})
test('Bootstrap modal opens and closes around migrated React forms',async()=>{
  installFixtures()
  const view=render(<>
    {element('button', { 'data-toggle': 'modal', 'data-target': '#numberModal' }, false, 'افزودن شماره')}
    <NumberModal userId={1}/>
  </>)
  const modal=view.container.querySelector('#numberModal')
  const trigger = view.getByRole('button', { name: 'افزودن شماره' })
  expect(trigger).toHaveAttribute('data-bs-toggle', 'modal')
  fireEvent.click(trigger)
  expect(modal).toHaveClass('show')
  fireEvent.click(view.getByRole('button',{name:'انصراف'}));await flush()
  expect(modal).not.toHaveClass('show')
})
test('Bootstrap 5 expands a migrated collapse trigger', async () => {
  const view = render(<>
    {element('button', { 'data-toggle': 'collapse', 'data-target': '#test-collapse' }, false, 'جزئیات')}
    <div id="test-collapse" className="collapse">محتوا</div>
  </>)
  const button = view.getByRole('button', { name: 'جزئیات' })
  const panel = view.container.querySelector('#test-collapse')
  fireEvent.click(button)
  fireEvent.transitionEnd(panel)
  expect(panel).toHaveClass('show')
  expect(button).toHaveAttribute('aria-expanded', 'true')
})
test('Bootstrap 5 dropdown uses its positioning dependency', () => {
  const view = render(<div className="dropdown">
    {element('button', { 'data-toggle': 'dropdown', 'aria-expanded': 'false' }, false, 'منو')}
    <ul className="dropdown-menu"><li>گزینه</li></ul>
  </div>)
  const button = view.getByRole('button', { name: 'منو' })
  fireEvent.click(button)
  expect(view.container.querySelector('.dropdown-menu')).toHaveClass('show')
  fireEvent.click(button)
  expect(view.container.querySelector('.dropdown-menu')).not.toHaveClass('show')
})
test('Popover still reads migrated options and positions through Bootstrap 5', async () => {
  const view = render(element('button', {
    'data-toggle': 'popover', 'data-content': 'محتوای راهنما', 'data-placement': 'bottom',
  }, false, 'راهنما'))
  const trigger = view.getByRole('button', { name: 'راهنما' })
  const popover = new bootstrap.Popover(trigger, { animation: false })
  try {
    fireEvent.click(trigger)
    expect(await view.findByRole('tooltip')).toHaveTextContent('محتوای راهنما')
    expect(trigger).toHaveAttribute('data-bs-placement', 'bottom')
    expect(window.jQuery).toBe($)
    expect($.fn.popover).toEqual(expect.any(Function))
  } finally {
    popover.dispose()
  }
})
test('legacy physical alignment utilities map to the equivalent Bootstrap 5 classes', () => {
  const view = render(element('div', { className: 'ml-lg-3 text-right badge badge-success' }, false, 'محتوا'))
  expect(view.getByText('محتوا')).toHaveClass('ms-lg-3', 'text-end', 'badge', 'text-bg-success')
})
