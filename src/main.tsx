import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

const navEntry = performance.getEntriesByType('navigation')[0] as
  | PerformanceNavigationTiming
  | undefined

// On refresh, always start at the top (even if an in-page #hash was active); preserve deep-link hashes on fresh visits.
if (navEntry?.type === 'reload' && window.location.hash) {
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
}
if (!window.location.hash) {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
