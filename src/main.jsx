import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

/* Font Awesome is fetched at low priority as media="print"; apply it once loaded.
   (Replaces an inline onload="" handler, which a strict CSP would block.) */
const faCss = document.getElementById('fa-css')
if (faCss) {
  if (faCss.sheet) faCss.media = 'all'
  else faCss.addEventListener('load', () => { faCss.media = 'all' }, { once: true })
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
