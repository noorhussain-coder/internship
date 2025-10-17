
import {Routes,Route} from 'react-router-dom'
import Home from './Pages/Home'
import Task from './Pages/Task'
import Completed from './Pages/Completed'
import Login from './Pages/Login'
import Register from './Pages/Register'
import CreateEvent from './Pages/Event/CreateEvent'
import AllEvent from './Pages/Event/AllEvent'
import UpdateEvent from './Pages/Event/UpdateEvent'
import { ToastContainer } from 'react-toastify'

import Home2 from './Home2'
import Dashboard from './Pages/Home'
import Navbar from './Component/Navbar'
import LoginRoute from './Component/LoginRoute'
import EventTask from './Pages/EventTask'
import EventDetails from './Component/EventDetails'

function App() {

  return (
    <>
    <Navbar/>
    <Routes>

     <Route  path='/' element={<Home2/> }/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
       <Route path='task' element={<EventTask/>}/>
       <Route path='/eventdetails/:id' element={<EventDetails/>}/>
       
       <Route path='tasks' element={<LoginRoute>  <Task/></LoginRoute>}/>
      
       <Route path='/dashboard' element={  <Dashboard/> }/> 
      
      
       <Route path='/createEvent' element={<CreateEvent/>}/>
      <Route path='/getEvent' element={<AllEvent/>}/>
      <Route path='/updateEvent/:id' element={<UpdateEvent/>}/>
     
      {/* <Route path='/task' element={<Task/>}/> */}
 
      
    
      </Routes>  
        <ToastContainer/>
    </>
  )
}

export default App
