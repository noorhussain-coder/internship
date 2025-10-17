import React, { useState } from 'react'
import { ContextData } from '../Context/Context'

const Register = () => {

const [email, setEmail] = useState('')
 const [password, setPassword] = useState('')
 const [name, setName] = useState('')
 const {register}=ContextData()
const handleSubmit=(e)=>{
  e.preventDefault()
  console.log(name,email,password)
  register(name,email,password)
}


  return (
    <div className=' h-screen '>
      <div className='flex flex-col justify-center items-center  space-y-3 p-3 '> 
        <div className='mb-7  pb-3'>
          <h2 className='text-4xl   text-gray-900 font-bold'>Register</h2>
        </div>
        <div className='bg-gray-100 w-200 h-100 rounded-2xl shadow-2xl '>
          <form onSubmit={handleSubmit}
          className=' space-y-3 px-3 py-4 m-2 '
          >
            <div className='flex flex-col p-2 '>
              <label htmlFor="" className='md:text-2xl text-xl uppercase font-bold '>name</label>
              <input type="text" placeholder='Enter Your Name'
              onChange={(e)=>setName(e.target.value)}
              className='p-2 text-xl '
              />
            </div>
            <div className='flex flex-col p-2 '>
              <label htmlFor="" className='md:text-2xl text-xl uppercase font-bold '>email</label>
              <input type="email"
              required 
              onChange={(e)=>setEmail(e.target.value)}
             className='p-2 text-xl '
             placeholder='Enter Your Email'
             />
            </div>
            <div className='flex flex-col p-2 '>
              <label htmlFor="" className='md:text-2xl text-xl uppercase font-bold '>password</label>
              <input type="password" 
              onChange={(e)=>setPassword(e.target.value)}
              className='p-2 text-xl '
              placeholder='Enter your password'
              required/>
            </div>
            <button type='submit' className=   'bg-blue-800  w-full p-2 text-xl text-white rounded-xl'>Submit</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register