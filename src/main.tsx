import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx' // This line connects your code
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)