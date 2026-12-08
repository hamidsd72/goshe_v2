import React from 'react'
import axios from 'axios'
import { beforeEach, test, expect, vi } from 'vitest'
import { render, act } from '@testing-library/react'
import { configureRouter } from '@/app/router'
import { routes } from '@/app/routes'
import { store } from '@/app/store'
import { installFixtures, user, author, category } from './fixtures'
const modules = import.meta.glob('../src/components/*.jsx',{eager:true})
const flush=()=>act(async()=>{for(let i=0;i<20;i++) await Promise.resolve()})
beforeEach(()=>{
  installFixtures(); localStorage.setItem('token','test-token'); localStorage.setItem('userId','1')
  store.commit('onStarted'); store.state.runAnimation=false; store.state.file='file'
  history.replaceState(null,'','/category'); configureRouter(routes)
})
test.each(Object.entries(modules))('%s renders with legacy prop contracts', async (name,module)=>{
  const message={...author,id:3,followId:author.userId,requestUser:1,userId:user,content:'پیام آزمایشی'}
  const item=name.includes('HeadMessage') ? message : name.includes('Post.jsx') ? {...author,slug:'test',content:'متن مقاله'.repeat(30),AuthorId:author,subject:'مقاله'} : author
  const props={item,author,category:[category],comment:[],numbers:[],meUnmber:user.username,
    auth_user:1,amount:100000,activeCallLog:0,allow:true,follow:false,itemNotFounf:false,
    items:[],me:author,sendbtn:true,logs:{},userId:1,id:1,title:category.title,slug:category.slug,baner:'/category.png'}
  const Page=module.default
  const declared=Object.fromEntries(Object.entries(props).filter(([key])=>Object.hasOwn(module.options.props || {},key)))
  // The consultant card only renders during the fixture's working hours.
  if (name.endsWith('/ShowCategory.jsx')) vi.setSystemTime(new Date(2026, 11, 8, 12))
  try {
    const view=render(<Page {...declared}/>); await flush()
    expect(view.container.innerHTML.length).toBeGreaterThan(0)
  } finally {
    if (name.endsWith('/ShowCategory.jsx')) vi.useRealTimers()
  }
})
test('a consultant without a linked account has no card or statistics request', async () => {
  const ShowCategory = modules['../src/components/ShowCategory.jsx'].default
  axios.post.mockClear()
  const view = render(<ShowCategory item={{ ...author, userId: null }} category={[category]} />)
  await flush()
  expect(view.container).toBeEmptyDOMElement()
  expect(axios.post).not.toHaveBeenCalled()
})
test('Star inherits parent color classes',async()=>{
  const Star=modules['../src/components/Star.jsx'].default
  const view=render(<Star className="text-zard"/>); await flush()
  expect(view.container.querySelector('svg')).toHaveClass('text-zard')
})
