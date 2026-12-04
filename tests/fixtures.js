import axios from 'axios'
export const user = {id:1, username:'9120000001', first_name:'کاربر', last_name:'آزمایشی', avatar:'/avatar.png',
  birthDay:'1370/01/01', codeMelly:'0012345678', province:'تهران', city:'تهران', address:'نشانی آزمایشی', is_staff:true}
export const author = {id:2, userId:{...user,id:2,first_name:'مشاور',username:'9129999999'}, category:[1], services:true,status:true,
  call_price:2000,msg_price:100,visit_type:'b',certificate:'کارشناسی ارشد',older:'معرفی مشاور',uid:123,shaba:'',document:true,
  oneDay:'08:00,20:00',twoDay:'08:00,20:00',treeDay:'08:00,20:00',fourDay:'08:00,20:00',fiveDay:'08:00,20:00',sixDay:'08:00,20:00',sevenDay:'08:00,20:00'}
export const page = results => ({results,next:null,previous:null,count:results.length})
export const category = {id:1,title:'مشاوره خانواده',slug:'family',image:'/category.png',icon:'/category.png'}
export const slot = {start:'2026-12-03T08:00:00+03:30',end:'2026-12-03T08:10:00+03:30'}
// Match the JSON serialization boundary of an actual HTTP response, including
// reactive arrays passed to PATCH handlers.
export function response(data,status=200) { return {data:JSON.parse(JSON.stringify(data)),status,headers:{'content-type':'application/json'}} }
export function installFixtures(overrides={}) {
  axios.get.mockReset(); axios.post.mockReset(); axios.patch.mockReset()
  axios.get.mockImplementation(async url => {
    const key = String(url).replace(/^\//,'')
    if (overrides[key]) return response(overrides[key])
    if (key.includes('api/auth/users/me') || key.startsWith('my-user/') || key.startsWith('admin-user/')) return response(user)
    if (key.startsWith('amount-user/')) return response({amount:1000000,admin:true,is_admin:true,is_superuser:true})
    if (key.startsWith('author-shift-list/')) return response({slots:[slot],amount_rial:200000})
    if (key.startsWith('admin-accounting/report/')) return response({...page([]),summary:{},totals:{}})
    if (key.startsWith('callAndMessageLog/')) return response({myRevenue:0,myCalls:0,myMessage:0,sum:0})
    if (key.startsWith('author/') && /^author\/\d/.test(key) || /^adminuserauthor\/\d/.test(key)) return response(author)
    if (key.startsWith('userauthor/')) return response(page([author]))
    if (key.startsWith('category/')) return response(page([category]))
    if (key.startsWith('exam/')) return response(page([{id:1,name:'آزمون',slug:'test',price:1000,authorId:author}]))
    if (key.startsWith('visit/exam/')) return response(page([{id:1,paid:true}]))
    if (key.startsWith('blog/1/')) return response({id:1,subject:'مقاله',content:'متن مقاله',category:[1],AuthorId:author})
    return response(page([]))
  })
  axios.post.mockImplementation(async url => {
    if (String(url).includes('countcomment')) return response({stars:5,comments:0})
    if (String(url).includes('answer/question/')) return response([])
    if (String(url).includes('find_author')) return response([])
    return response({id:10,allow:true,auth_token:'test-token',...page([])})
  })
  axios.patch.mockImplementation(async (_url,data) => response({...user,...data}))
}
