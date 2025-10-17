import React from 'react'
import fram from '../assets/Frame.jpg'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div className=' h-screen  text-white'>
<img src={fram} alt="relative " />
      <div className='flex  h-screen  w-full flex-col justify-center items-center absolute top-0'>
    
      <h2 className='font-bold text-5xl mb-3 p-3'>Reserve Your Table</h2>
      <div>
        <button className=' border-3 border-gray-500 p-3  cursor-pointer rounded-xl  text-2xl font-bold'><Link to='/reservation'>Book A Table</Link> </button>
      </div>
 
      </div>
    </div>
  )
}

export default Home