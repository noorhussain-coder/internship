import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div>
      <div className='h-screen  flex  w-full '>
<nav className='w-60 bg-gray-100 px-4  py-5  rounded-2xl shadow-2xl  ' >
<h2 className='text-3xl font-bold'>Dashboard</h2>
<ul className='space-y-2 mt-3'>

  
    <li><Link to={'/task'} className='text-xl font-bold '>task</Link></li>
    {/* <li><Link to={'completed'} className='text-xl font-bold '>Completed</Link></li> */}
    <li><Link to={'/createEvent'} className='text-xl font-bold '>TaskCreate</Link></li>
</ul>
</nav>
<main className='w-full'>
  <div>
    <h2 className='text-2xl font-bold  px-3 '>Welcome to Dashboard </h2>
   
  </div>
<Outlet/>
</main>


      </div>
        


    </div>
  )
}

export default Dashboard