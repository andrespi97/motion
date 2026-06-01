import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { initGpuMotion } from './lib/gpuMotion'
import App from './App.tsx'

initGpuMotion()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
