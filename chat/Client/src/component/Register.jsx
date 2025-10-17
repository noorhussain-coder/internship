import React from 'react'
import { useState } from 'react';
import { ContextData } from './context';

const Register = () => {
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const [username, setUsername] = useState("")
const { Register } = ContextData()
const handleSubmit = async (e) => {
e.preventDefault()
Register({ username, email, password })
setEmail("")
setPassword("")
setUsername("")


}


    return (
   <div className="flex justify-center items-center min-h-screen bg-gray-100">
           <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
     <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
                   value={username}
            onChange={(e)=>setUsername(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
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
            Register
          </button>
            <div>
            <p className="text-center text-gray-500 mt-4">
              Already have an account? <a href="/" className="text-blue-500 hover:underline">Login</a>
            </p>
          </div>
        </form>
 </div>
      </div>
  )
}

export default Register