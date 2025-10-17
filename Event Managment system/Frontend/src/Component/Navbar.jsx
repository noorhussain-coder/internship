import React from 'react'
import { Link } from 'react-router-dom'
import { ContextData } from '../Context/Context'

const Navbar = () => {

  const{Logout}=ContextData()

const role=localStorage.getItem('role')
const token=localStorage.getItem('token')
const loggedin=localStorage.getItem('loggedin')
// const handleLogout=(e)=>{

// }
  return (
    <div className='flex items-center   justify-around my-2 p-2'>
        <h2 className='text-2xl font-bold'>EMS</h2>
        <nav>
        <ul className='flex  gap-5'>
            <li><Link to='/' className='text-xl font-bold cursor-pointer  p-2 rounded-2xl hover:bg-black hover:text-white'>Home</Link></li>
            {/* <li><Link to='/task' className='text-xl font-bold cursor-pointer  p-2 rounded-2xl hover:bg-black hover:text-white'>Register</Link></li> */}
          

            
          {
          role ? (     <>
           <li><Link  to={'#'} className='text-xl font-bold cursor-pointer  p-2 rounded-2xl hover:bg-black hover:text-white'
              onClick={() => {   Logout();  }}
            >Logout</Link></li>

                          <li><Link to='/task' className='text-xl font-bold cursor-pointer  p-2 rounded-2xl hover:bg-black hover:text-white'>Task</Link></li>
                          
                     </>): <li><Link to='/login' className='text-xl font-bold cursor-pointer  p-2 rounded-2xl hover:bg-black hover:text-white'>Login</Link></li>
          }
          {
            role==="admin"?(     <li><Link to='/dashboard' className='text-xl font-bold cursor-pointer  p-2 rounded-2xl hover:bg-black hover:text-white'>dashboard</Link></li> ):""
          }

         
        </ul>
          
        </nav>
     
    </div>
  )
}

export default Navbar