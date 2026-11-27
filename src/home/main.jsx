import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import HomeApp from './HomeApp.jsx'
// global.css keeps the shared cart, search, bulk-order form and phone bar
// working; home.css re-colours them and styles everything new.
import '../styles/global.css'
import './home.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HomeApp />
  </StrictMode>,
)
