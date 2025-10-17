import { Routes,Route } from "react-router-dom"
import Home from "./page/Home"
import Navbar from "./component/Navbar"
import CreateProduct from "./page/CreateProduct"
import Register from "./component/Register"
import DetailProduct from "./page/DetailProduct"
import Dashboard from "./page/Dashboard"
import ViewProduct from "./page/ViewProduct"
import Success from "./component/Success"
import Login from "./component/Login"
import OderProduct from "./page/OderProduct"
import UserOder from "./page/UserOder"
import AuthLogin from "./AuthLogin"

function App() {


  return (
    <>
    <Navbar/>
    <Routes>
         <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
     <Route element={<AuthLogin/>}>  
      <Route path='/' element={<Home/>} />
      <Route path='/create' element={<CreateProduct/>} />

   
      <Route path='/order' element={<UserOder/>} />
      <Route path='/detailpage/:id' element={<DetailProduct/>} />
      <Route path="/dashboard"  element={<Dashboard/>}  />
      <Route path="/viewproduct"  element={<ViewProduct/>}  />
      <Route path="/orderproduct"  element={<OderProduct/>}  />
      <Route path="/sucess"  element={<Success/>}  />
</Route>  
      
    </Routes>
    </>
  )
}

export default App
