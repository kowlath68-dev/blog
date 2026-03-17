import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './Login'
import Forgot from './Forgot'
import Register from './Register'
import Home from './Home'
import Landing from './Landing'
import Profile from './Profile'
import Addblog from './Addblog'
import Viewblog from './Viewblog'
import About from './About'
import Logout from './Logout'
import Admin from './Admin'
import Admindash from './Admindash'
import Adminprofile from './Adminprofile'

import Adminview from './AdminView'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/forgot" element={<Forgot />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/addblog" element={<Addblog />} />
          <Route path="/viewblog" element={<Viewblog />} />
          <Route path="/about" element={<About />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admindash" element={<Admindash />} />
          <Route path="/adminprofile" element={<Adminprofile />} />
          <Route path="/adminview" element={<Adminview />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
