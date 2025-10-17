import React from 'react'

import ems from '../src/assets/ems.png'

const Home2 = () => {
  return (
<div className='  h-screen  grid grid-cols-2  px-3 '>
 
      <div className='flex  flex-col items-center justify-center gap-7 '>
      <h2 className='md:text-7xl text-4xl  font-bold '>Welcome to EMS</h2>
      <p className='text-xl font-sm'>Manage the task on the One step</p>
      
    </div>
     <div className='flex '>
<img src={ems} alt="logo" />
       </div>
</div>
  )
}

export default Home2