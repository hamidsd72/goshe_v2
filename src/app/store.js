import axios from 'axios'
import { reactive } from './reactive'
let revision = 0
const subscribers = new Set()
let pending = false
function changed() {
  if (pending) return
  pending = true
  queueMicrotask(() => { pending = false; revision++; subscribers.forEach(fn => fn()) })
}
const state = reactive({
  baseUrl: import.meta.env.VITE_API_BASE_URL || '/api-backend/',
  isAuthenticated: !!localStorage.getItem('token'), token: localStorage.getItem('token') || '',
  pwaCheck: localStorage.getItem('pwa') === 'true', filter: false, username: '', doctor: '',
  userId: '', amount: '', section: '', consolationCategory: 'مشاور گوش شنوا', file: 'file', runAnimation: true,
}, changed)
let validation
export const store = {
  state,
  subscribe(fn) { subscribers.add(fn); return () => subscribers.delete(fn) },
  snapshot() { return revision },
  commit(type, token) {
    if (type === 'onStarted') {
      state.isAuthenticated = !!localStorage.getItem('token')
      state.pwaCheck = localStorage.getItem('pwa') === 'true'
    } else if (type === 'login') {
      state.isAuthenticated = true; state.token = token
      localStorage.setItem('token', token)
      axios.defaults.headers.common.Authorization = 'Token ' + token
    } else if (type === 'logout') {
      state.isAuthenticated = false; state.token = ''
      delete axios.defaults.headers.common.Authorization
      for (const key of ['token', 'doctor', 'userId', 'username', 'amount']) localStorage.removeItem(key)
    } else throw Error('Unknown store mutation: ' + type)
  },
  dispatch(type) {
    if (type !== 'onStart') throw Error('Unknown store action: ' + type)
    const token = localStorage.getItem('token')
    if (!token) { store.commit('logout'); return Promise.resolve() }
    if (validation) return validation
    axios.defaults.headers.common.Authorization = 'Token ' + token
    validation = axios.get('/api/auth/users/me/').then(() => {
      if (localStorage.getItem('token') === token) store.commit('login', token)
    }).catch(error => {
      if ([401,403].includes(error.response?.status) && localStorage.getItem('token') === token) store.commit('logout')
    }).finally(() => { validation = null })
    return validation
  },
}
if (state.token) axios.defaults.headers.common.Authorization = 'Token ' + state.token
