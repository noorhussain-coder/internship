import { useState } from "react";
import { useContext } from "react";
import { createContext } from "react";


export const MainContext = createContext()
export const ContextProvider = ({ children }) => {
const [userLogin, setuserLogin] = useState({})


    const  Register=async({username,email,password})=>{
          const response = await fetch('http://localhost:4000/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({email, password, username})
  });
    const data = await response.json(); 
    console.log(data);
    }
    const Login=async({email,password})=>{
          const response = await fetch('http://localhost:4000/login', { method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({email, password})})
       const data = await response.json(); 
    console.log(data);
    setuserLogin(data?.user)
}
console.log(userLogin ,"login user")
    return (
        <MainContext.Provider value={{Register, Login,userLogin}}>
            {children}
        </MainContext.Provider>
    )
}

export const ContextData = () => useContext(MainContext)