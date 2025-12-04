import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Outlet, Link, NavLink } from 'react-router-dom'
import React from 'react'

function App() {
  return(
    <div>
      <h1>Mi App</h1>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>
      <Outlet />
    </div>
  )
}

export default App
