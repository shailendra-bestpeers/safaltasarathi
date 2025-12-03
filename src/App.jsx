import React from 'react'
import { Outlet } from 'react-router-dom'
import "./App.css"
import Navbar from './components/navbar/Navbar'

const App = () => {
  return (<>
     <Outlet />
  </>
  )
}

export default App