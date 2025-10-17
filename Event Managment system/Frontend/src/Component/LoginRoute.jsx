import { Navigate } from "react-router-dom"
import { ContextData } from "../Context/Context"



const LoginRoute=({children})=>{

// const {user}=ContextData()

// if(!user) return (<Navigate to={'/login'}/>)
const token=localStorage.getItem('token')
const role=localStorage.getItem('role')
if(!token) {
    return <Navigate to={'/login'}/>
}
if(role==='user'){
   return <Navigate to={'/'}/>
}   
  
//  if(role==='admin'){
//      return <Navigate to={'/dashboard'}/>
// }
 if (role !== "admin") {
    return <Navigate to="/" />;
  }
 return children
}
export default LoginRoute