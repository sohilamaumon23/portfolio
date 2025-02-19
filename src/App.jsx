import React from 'react'
import Header from './components/Header'
import Home from './components/Home'
import AboutMe from './components/AboutMe'
import Services from './components/Services'
import { Route, Routes } from 'react-router-dom'
import Por from './components/Por'
import Contact from './components/Contact'
const App = () => {
  return (
    <div>
        <Header/>
       
    <Routes>
    <Route path='/' element= {<Home/>} />
      <Route path='/aboutme' element= {<AboutMe/>} />
      <Route path='/services' element= {<Services/>} />
      <Route path='/por' element= {<Por/>} />
      <Route path='/contact' element= {<Contact/>} />
    </Routes>

    </div>
  )
}

export default App