import React from 'react'
import { useState } from 'react'
import { ContextData } from '../Context/Context'

const Login = () => {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const {Login}=ContextData()
  const handleSubmit=(e)=>{
    e.preventDefault()
    Login(email,password)
    

  }
  return (
    <div className='  h-screen justify-center items-center flex '>
      <div className='flex  flex-col justify-center items-center'> 
        <div className=' m-2 py-2 my-7 '>
          <h2 className='text-3xl  text-gray-900 font-bold'>LOGIN</h2>
        </div>
        <div className='w-250 ' >
          <form onSubmit={handleSubmit}
          className='bg-gray-100 p-20  shadow-2xl rounded-2xl'
          >
         
            <div className='flex flex-col p-2  '>
              <label htmlFor="" className='md:text-2xl text-xl uppercase font-bold  '>email</label>
              <input type="email"

              required 
              onChange={(e)=>setEmail(e.target.value)}
             className='p-2 text-xl  ' 
             placeholder='Email'
             />
            </div>
            <div className='flex flex-col p-2 '>
              <label htmlFor="" className='md:text-2xl text-xl uppercase font-bold '>password</label>
              <input type="password" 
              onChange={(e)=>setPassword(e.target.value)}
              className='p-2 text-xl '
              placeholder='password'
              required/>
            </div>
            <button type='submit' className=   'bg-blue-700  w-full p-2 text-xl text-white rounded-xl'>Submit</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login