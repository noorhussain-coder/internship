import React from 'react'
import { Link } from 'react-router-dom'

const Success = () => {
  return (
    <div>
        <div className='flex flex-col justify-center items-center mt-10 font-bold text-green-700'>
            <h2 className='text-4xl'>SUCCESSFULY ORDER CONFORM     </h2>
            <p className='text-xl mt-7'><Link to={'/'}>Back to Home</Link></p>
        </div>
    </div>
  )
}

export default Success