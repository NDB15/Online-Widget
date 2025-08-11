import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppLauncher } from './components/AppLauncher'
import './index.css'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Root element not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <AppLauncher />
  </StrictMode>,
)
