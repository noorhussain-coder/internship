import React from 'react'
import { useState } from 'react'
import { ContextData } from '../Context/Context'
import { useNavigate } from 'react-router-dom'

const Login = () => {
const {Login}=ContextData()

const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const navidate=useNavigate()
const submitHandler=(e)=>{
  e.preventDefault()
  Login(email,password)
  navidate('/')

}
  return (
   <div className=' justify-center flex items-center my-10'>
     <div className='flex w-[500px]    flex-col justify-center items-center     shadow-2xl'>
      <div className='w-full p-2 px-4'>
        <h2 className='text-3xl font-bold '>Login</h2>
      <form onSubmit={submitHandler}
      className='flex flex-col gap-3 '
      >
       
        <div className='flex flex-col' >
                 <label className='text-xl font-bold py-3' htmlFor="">Email</label>
          <input type="email" placeholder='Enter your Email' 
          className=' p-3 border-3  rounded-xl'
             onChange={(e)=>setEmail(e.target.value)}   required
          />
        </div>
        <div className='flex flex-col' >
          <label className='text-xl font-bold py-3 w-full ' htmlFor="">password</label>
          <input type="text" placeholder='Enter your password' 
          className=' p-3 border-3  rounded-xl'
             onChange={(e)=>setPassword(e.target.value)}   required
          />
        </div>
        <div>
          <button  className='text-xl font-bold py-4 my-5 bg-blue-600 text-white w-full cursor-pointer  ' type='submit'> Submit</button>
        </div>
        <div className='flex justify-between '>
          <a className='text-xl py-3 text-blue-500' href="/register"><p>Already Register an Account </p></a>
          <p className='text-xl font-bold py-3'>forgetPassword</p>
        </div>
      </form>

      </div>
          </div>
   </div>
  )
}

export default Login