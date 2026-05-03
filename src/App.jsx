import React from 'react'
import Authcontext from './context/Authcontext'
import InventoryProvider from './context/InventoryContext'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/Approutes'

function App() {
  return (
    <div>
     <Authcontext/>
      <InventoryProvider/>
     
    </div>
  )
}

export default App
