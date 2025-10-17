import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ContextData } from '../Context/Context'

const Register = () => {
const {Register}=ContextData()
 const [username,setUsername]=useState('')   
 const [email,setEmail]=useState('')   
 const [password,setPassword]=useState('')   


 const handleSubmit=(e)=>{
     e.preventDefault()
    Register(username,email,password)

     setEmail("")
     setPassword("")
     setUsername("")
 }
  return (
    <div className='h-screen w-full'>
       <div className='flex  flex-col justify-center items-center mt-10'>
         <h2 className='text-2xl font-bold  text-gray-800'>Register</h2>


        <div className='w-[300px] ' >
            <form onSubmit={handleSubmit}>
                <div className='flex flex-col p-2 gap-2'>
                    <label htmlFor="" className='text-xl  font-bold'>username</label>
                    <input type="text"placeholder='username' 
                     onChange={(e)=>setUsername(e.target.value)}
                     required
                     value={username}
                    className=' py-1  text-xl'
                    />
                </div>
                <div  className='flex flex-col p-2 gap-2'>
                    <label htmlFor="" className='text-xl font-bold '>email</label>
                    <input type="email"placeholder='email'
                     onChange={(e)=>setEmail(e.target.value)}
                      value={email}      required
                      className=' py-1  text-xl' />
                </div>
                <div  className='flex flex-col p-2 gap-2'>
                    <label htmlFor="" className='text-xl  font-bold'>password</label>
                    <input type="password"placeholder='password'
                      className=' py-1 text-xl '
                       onChange={(e)=>setPassword(e.target.value)}
                          required
                          value={password}
                      />
                </div>
                <div className=' flex  justify-center my-2'>
                    <button type='submit'
                    className='p-2 bg-blue-600  text-white  rounded-xl'
                    >Register</button>
                </div>
                <div className='flex justify-around'>
                    <p className='text-blue-600  font-bold'><Link to={'/login'}>Already Register</Link></p>
                    <p  className='text-blue-600 '>Forrget password</p>
                </div>
            </form>
        </div>
       </div>
    </div>
  )
}

export default Register