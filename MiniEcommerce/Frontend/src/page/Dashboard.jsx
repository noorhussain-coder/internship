import React from 'react'
import  {Link, Outlet} from 'react-router-dom'
const Dashboard = () => {
  return (
    <div className='h-screen flex w-full'>
        <div className='w-60 bg-gray-200 px-2 rounded-2xl h-full'>
    <nav>
        <h2 className='text-xl font-bold'>Dashboard</h2>
        <ul className='space-y-3 mt-5'>
            <li><Link to={'/create'}>createProduct</Link></li>
            <li>  <Link to={'/viewproduct'}>viewproduct</Link></li>
            <li>  <Link to={'/orderproduct'}>orderproduct</Link></li>

        </ul>
    </nav>

        </div>
        <div className='w-full'>
           
            <div className=' items-center flex justify-center'>
                <h2 className='text-2xl font-bold text-gray-900'>Deshboard </h2>
            </div>
           <Outlet/> 
        </div>
    </div>
  )
}

export default Dashboard