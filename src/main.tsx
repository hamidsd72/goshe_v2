import { createRoot } from 'react-dom/client'
import axios from 'axios'
import './app/legacyJquery.js'
import 'bootstrap/dist/css/bootstrap.css'
import './styles/bootstrap-legacy.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { installApiTransport } from './utils/apiTransport.js'
import { configureRouter, router } from './app/router.js'
import { routes } from './app/routes.js'
import App from './App.tsx'
installApiTransport(axios, import.meta.env.VITE_API_BASE_URL || '/api-backend/', window.location.origin)
const root = createRoot(document.getElementById('root')!)
const unsubscribe = router.subscribe(() => {
  unsubscribe()
  // Legacy mount requests include writes. Avoid StrictMode double effects in phase one.
  root.render(<App />)
})
configureRouter(routes, async (path: string, signal: AbortSignal) => {
  const { data } = await axios.get<{ destination: string | null }>('redirect-routes/lookup/', {
    params: { path },
    headers: { Authorization: null },
    signal,
    timeout: 2000,
  })
  return data.destination
})
