import React from 'react'
import { Link,Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div className=' flex  h-screen w-full bg-gray-100' >
<nav className='w-64 bg-gray-900 text-white p-4' >

    <h2 className='text-xl font-bold mb-6'>Admin Dashboard</h2>
  <ul className='space-y-3'>
    <li><Link to={'allreservation'} className='text-xl font-bold '>All Reservation</Link></li>
    <li><Link to='table'className='text-xl font-bold '>Table</Link></li>
    <li><Link to='createTable'className='text-xl font-bold '>createTable</Link></li>
  </ul>

</nav>   
    <div className="  w-full">
    <div className='flex justify-center'> <h1 className='font-bold  text-2xl'>welcome to dashboard</h1></div>
      <Outlet/>
    </div>
    
    </div>
    
  )
}

export default Dashboard