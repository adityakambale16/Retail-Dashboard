import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import StockPage from './pages/StockPage'

function App() {

  return (
    <div className="app-shell">
      <StockPage/>
    </div>
  )
}

export default App
