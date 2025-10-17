import React from 'react'
import { Link } from 'react-router-dom'
import SideCart from './sideCart'
import { ContextData } from '../Context/Context'

const Navbar = () => {
   const {Logout,user}=ContextData()
   const role=localStorage.getItem("user")
   const loggedin=localStorage.getItem("loggedin")
console.log(loggedin)
  return (
   
    <div className='flex  justify-around '>
        <div>
            <h2>Ecomer</h2>
        </div>
        <div>
            <ul className='flex  gap-3'>
               
                {/* <li><Link to='/order'>order</Link></li> */}
               
                
               {role==="admin"&&( <li><Link to='/dashboard'>Dashboard</Link></li>)}
                  {loggedin==="true" ?( <><li className='cursor-pointer' onClick={()=>{Logout()}}>logout</li>
                   <li><Link to='/'>Home</Link></li>
                  </>):(<li><Link to='/login'>login</Link></li>)}   
           <li>
                   <SideCart/>
           </li>
            </ul>
        </div>
    



    </div>
  )
}

export default Navbar