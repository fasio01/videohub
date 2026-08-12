import { useEffect, useState } from 'react'

import './App.css'

import { Routes, Route, Link } from 'react-router-dom'
import axios from 'axios';
import Loading from './components/Loading';
import VideoGrid from './components/VideoGrid';
import Header from './components/Header';
import Home from './pages/Home';
import Favourites from './pages/Favourites';




function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/favourites' element={<Favourites />} />
      </Routes>

    </>
  )
}

export default App
