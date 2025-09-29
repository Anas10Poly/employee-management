import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListEmployees from './compenents/ListEmployees'
import HeaderCompenent from './compenents/headerCompenent'
import FooterCompennet from './compenents/FooterCompennet'
import { BrowserRouter,Route, Routes,} from 'react-router-dom'
import AddEmployee from './compenents/AddEmployeeComponent'

function App() {
  

  return (
    <>
     <HeaderCompenent />
      <BrowserRouter>
        <Routes>
          <Route path="/"  element={<ListEmployees />} />
          <Route path="/employee"  element={<ListEmployees />} />
          <Route path="/add-employee"  element={< AddEmployee/>} />
          <Route path="/edit-employee/:id"  element={< AddEmployee/>} />
        </Routes>
      </BrowserRouter>
      <FooterCompennet></FooterCompennet>
      
    </>
  )
}

export default App
