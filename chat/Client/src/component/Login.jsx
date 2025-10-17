import React from 'react'
import { useState } from 'react'
import { ContextData } from './context'
import { useNavigate } from 'react-router-dom'

const Login = () => {

const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const { Login ,userLogin} = ContextData()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
   e.preventDefault()
    Login({ email, password })
    setEmail("")
    setPassword("")



    }
    // console.log(userLogin)
    if(userLogin?.username){
    navigate('/chat')
    }
    

  return (
     <div className="flex justify-center items-center min-h-screen bg-gray-100">
           <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">login</h2>
     <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="email"
            placeholder="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-200"
          >
            Login
          </button>
          <div>
            <p className="text-center text-gray-500 mt-4">
              create  an account? <a href="/register" className="text-blue-500 hover:underline">Register</a>
            </p>
          </div>
        </form>
 </div>
      </div>
  )
}

export default Login