import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const AuthLogin = () => {
    const isLoogedIn=localStorage.getItem("loggedin")

  return (
    isLoogedIn?<Outlet/>:<Navigate to={'/login'}/>
  )
}

export default AuthLogin