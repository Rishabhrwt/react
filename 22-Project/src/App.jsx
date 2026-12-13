import React from 'react'
import Navbar from './components/Navbar'
import Search from './pages/Search'
import { Route, Routes } from 'react-router-dom'
import ReciepeDetails from './pages/ReciepeDetails'
import About from './pages/About'
import Contact from './pages/Contact'

const App = () => {
  return (
    <div>
        <Navbar />
        <Routes>
          <Route path='/' element={<Search />} />
          <Route path='/recipe/:id' element={<ReciepeDetails />}/>
          <Route path='/about' element={<About />}/>
          <Route path='/contact' element={<Contact />}/>
        </Routes>
    </div>
  )
}

export default App