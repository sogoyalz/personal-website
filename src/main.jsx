import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/geist-mono/wght.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './index.css'
import App from './App'

function render() {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}

// Safari can run this before the stylesheet has arrived, and the canvases read
// their colours from it. Wait for those, but never hold the page back for long.
const giveUp = performance.now() + 4000
function whenStyled() {
  const styled = getComputedStyle(document.documentElement).getPropertyValue('--color-fg').trim()
  if (styled || performance.now() > giveUp) render()
  else setTimeout(whenStyled, 16)
}
whenStyled()
