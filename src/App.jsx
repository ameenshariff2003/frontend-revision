import { useState } from 'react'

import './App.css'
import Page from './components/Page'
import { Route, Routes } from 'react-router-dom'
import Update from './components/Update'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Page/>} />
      <Route path='/:id' element={<Update/>}/>
    </Routes>

    </>
  )
}

export default App
