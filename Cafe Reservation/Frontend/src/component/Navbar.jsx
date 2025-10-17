import React, { useEffect, useState } from 'react'
import  {Link} from 'react-router-dom'
import { MdMenu} from 'react-icons/md'
import { ContextData } from '../Context/Context'
const Navbar = () => {

const [toggle,setToggle]=useState(false)
const [isLoggedIn,setIsLogin]=useState(false)
const {logout}=ContextData()
const role=localStorage.getItem('role')
const token=localStorage.getItem('token')
console.log(token,'token')
useEffect(()=>{
  setIsLogin(!token)
},[])
  return (
    <div>
        <div className='bg-gray-700 text-white flex  relative justify-between items-center py-5 px-2  z-21  '>
          <div>
            <h2 className='font-bold uppercase'>Cafe Reservation</h2>

          </div>
          <div>
            <ul className='hidden md:flex  space-x-8 '>
              <li><Link to={"/"} className='cursor-pointer font-bold text-2xl px-2 '  >Home</Link></li>
               <li><Link to={"/reservation"}className='cursor-pointer font-bold text-2xl px-2 ' >Book-cafe</Link></li>
            {(!token&& !role )?  <li><Link to={"/register"}className='cursor-pointer font-bold text-2xl px-2 '  >Register</Link></li>:("")}
                   
               
               {/* <li><Link to={"/"}className='font-bold text-xl' >service</Link></li>
              <li><Link to={"/"}className='font-bold text-xl' >About</Link></li>  */}
             
              
             {
              role==="admin"?(<div className='flex space-x-5'>
               
              {/* <li><Link to={"/allreservation"}className='font-bold text-xl' >Reservation</Link></li> */}
              <li><Link to={"/dashboard"}className='font-bold text-xl' >Dashboard</Link></li>
             </div>)
              
              :("")
             }
       {(role === "user" || role === "admin") ? (
  <li
    className="cursor-pointer font-bold text-2xl px-2"
    onClick={logout}
  >
    Logout
  </li>
) :  <li><Link to={"/login"}className='cursor-pointer font-bold text-2xl px-2 '  >Login</Link></li>}

            </ul>
          </div>
          <MdMenu className='md:hidden  text-4xl cursor-pointer'
          onClick={()=>setToggle(!toggle)}
          />
          <div className={`md:hidden  ${toggle?'block':'hidden'}  absolute  right-1  top-3  bg-yellow-700  px-4 w-50 mt-8 shadow-2xl  rounded-2xl`}   >
            <div className='relative'>
              <div className='right-0 absolute  cursor-pointer'
              onClick={()=>setToggle(!toggle)}
              > <p className='text-xl font-bold'>X</p>  </div>
              <ul className=' space-x-8   p-2 space-y-4  '>
              <li><Link to={"/"} className='font-bold text-xl px-2   p-2 cursor-pointer'   >Home</Link></li>
              <li><Link to={"/"}className='font-bold text-xl px-2   p-2'  >service</Link></li>
              <li><Link to={"/"}className='font-bold text-xl px-2   p-2'  >About</Link></li>
              <li><Link to={"/table"}className='font-bold text-xl px-2   p-2'  >Book-cafe</Link></li>
              <li><Link to={"/order"}className='font-bold text-xl px-2   p-2'  >Order</Link></li>
              <li><Link to={"/register"}className='font-bold text-xl px-2   p-2'  >Register</Link></li>
            </ul>
            </div>
          </div>
            
        </div>
    </div>
  )
}

export default Navbar