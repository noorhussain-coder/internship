import { useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Children, createContext } from "react";
import { Await, Navigate, useNavigate } from "react-router-dom";
import {toast } from 'react-toastify'


const MainContext=createContext()

export const ContextProvider=({children})=>{
    const [allevent,setAllEvent]=useState('')
    const [user,setUser]=useState(null)
  
const Register= async(name,email,password )=>{
    const response=await fetch('http://localhost:4000/ems/register',{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name,email,password})
    })
    const result=await response.json()
    console.log(result)
}
const Login= async(email,password )=>{
    const response=await fetch('http://localhost:4000/ems/login',{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        credentials: "include", 
        body:JSON.stringify({email,password}),
      
    })
    const result=await response.json()
    if(response.ok){   
        // setUser(result?.user)
        localStorage.setItem('role',result?.user?.role)
        localStorage.setItem('loggedin',true)
      toast.success("login Successfully")
       window.location.reload();
    }
    toast.error(result.message)
  
}
 const Logout=()=>{
localStorage.removeItem('token')
localStorage.removeItem('role')
localStorage.removeItem('loggedin')
toast.success("logout Successfully");
window.location.reload();
<Navigate to={'/login'}/>


}




 const CreateEvent=async (title,description,date,maxParticipants)=>{
    const response=await fetch('http://localhost:4000/ems/createEvent',{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({title,description,date,maxParticipants})

    })
     const result= await response.json()
    // console.log(result)
    toast.success(result.message)
    
 }   
 const GetEvent=async ()=>{
    const response=await fetch('http://localhost:4000/ems/getEvent',{
        method:"GET",
        headers:{'Content-Type':'application/json'},
      

    })
     const result= await response.json()
     setAllEvent(result)
    
 }   

 const UpdateEvent=async (id,title,description,date,maxParticipants)=>{
    const response=await fetch(`http://localhost:4000/ems/updateEvent/${id}`,{
        method:"PUT",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({title,description,date,maxParticipants})

    })
     const result= await response.json()
    console.log(result)
 }   
 const DeleteEvent= async(id)=>{
    const response= await  fetch(`http://localhost:4000/ems/deleteEvent/${id}`,{
        method:"DELETE",
        headers:{'Content-Type':'application/json'}
    })
    const result= await response.json()
    console.log(result)

 }
//  useEffect(()=>{
//     GetEvent()
//  },[])

    return <MainContext.Provider value={{CreateEvent,GetEvent,UpdateEvent,DeleteEvent,allevent,Register,Login,user,Logout}}>{children}</MainContext.Provider>
}

export const ContextData=()=>useContext(MainContext)