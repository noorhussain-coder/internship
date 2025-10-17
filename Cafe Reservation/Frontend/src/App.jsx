import { useState } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './page/Home'
import Navbar from './component/Navbar'
import Table from './page/Table'
import Reservation from './page/Reservation'
import {ToastContainer} from 'react-toastify'
import AllReservation from './page/AllReservation'
import { UserReserve } from './page/userReserve'
import Register from './page/Register'
import Login from './page/Login'
import AdminRoute from './component/AdminRoute'
import Dashboard from './page/Dashbord'
import CreateTable from './page/createTable'

function App() {


  return (
    <>
   {/* <BrowserRouter> */}
   <Navbar/>
   <Routes>
    <Route  path='/' element={<Home/>}/>
    
    <Route  path='/register' element={<Register/>}/>
    <Route  path='/login' element={<Login/>}/>
    <Route  path='/reservation' element={<Reservation/>}/>
    

 

    <Route path='/dashboard'
    element={<AdminRoute> <Dashboard/> </AdminRoute>}
    >
        <Route  path='allreservation' element={<AllReservation/>}/>
         <Route  path='allreservation/:id' element={<UserReserve/>}/>
         <Route  path='createTable' element={<CreateTable/>}/>
        <Route  path='table' element={<Table/>}/>
     </Route>
   </Routes>
   <ToastContainer/>
   {/* </BrowserRouter> */}
    </>
  )
}

export default App
