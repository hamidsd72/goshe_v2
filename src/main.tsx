import { createRoot } from 'react-dom/client'
import axios from 'axios'
import './app/legacyJquery.js'
import 'bootstrap/dist/css/bootstrap.css'
import './styles/bootstrap-legacy.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { installApiTransport } from './utils/apiTransport.js'
import { configureRouter } from './app/router.js'
import { routes } from './app/routes.js'
import App from './App.tsx'
installApiTransport(axios, import.meta.env.VITE_API_BASE_URL || '/api-backend/', window.location.origin)
configureRouter(routes)
// Legacy mount requests include writes. Avoid StrictMode double effects in phase one.
createRoot(document.getElementById('root')!).render(<App />)
