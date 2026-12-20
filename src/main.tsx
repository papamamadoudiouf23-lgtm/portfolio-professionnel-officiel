import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const elementRoot = document.getElementById('root')

if (!elementRoot) {
  throw new Error("L'élément HTML #root est introuvable.")
}

createRoot(elementRoot).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
