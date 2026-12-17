import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import EcranDeSecours from './composants/EcranDeSecours.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EcranDeSecours>
      <App />
    </EcranDeSecours>
  </StrictMode>,
)
