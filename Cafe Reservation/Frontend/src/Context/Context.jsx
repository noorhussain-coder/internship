import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


const MainContext=createContext()
export  const ContextProvider=({children})=>{
        const [Reservation,setReservation]=useState('')
        const BaseUrl='http://localhost:4000/cafe'
        const [ReservationAll,setReservationAll]=useState([])
        const [detailReservation,setDetailReservation]=useState(null)
        const [allTables,setAllTables]=useState([])
         const navigate=useNavigate()   
const createReservation= async(name,phone,date,time,tableNumber,guests)=>{
                //  console.log(Reservation,'at context')

try {
           const response=await fetch('http://localhost:4000/cafe/createReservation',{
                method:"Post",
                headers:{"Content-Type": "application/json"},
                body:JSON.stringify({name,phone,date,time,tableNumber,guests})
                // body:JSON.stringify(Reservation)
            })
           
            const data=await response.json()
            // console.log(data)

            toast.success('Reservation successfuly') 
 } catch (error) {
    toast.error('reservation faild please try-agian')
 }      
        }
 
const allReservations= async()=>{
    try {
        const response=await fetch(`${BaseUrl}/Reservations`)
            if (!response.ok) {
        throw new Error("Failed to fetch reservations");
      }
        const data= await response.json()
        // console.log(data)
        setReservationAll(data)

    } catch (error) {
        console.log(error.message)
    }
}        


const userReservation=async (id)=>{
 const reservation= await  ReservationAll.find((elem)=>elem._id===id)
 console.log(reservation,'one')

 setDetailReservation(reservation)           
}
const RemoveReservation=async(id)=>{
    const response=await fetch(`${BaseUrl}/DeleteReservation/${id}`,{
        method:"DELETE",
        headers:{"Content-Type": "application/json"},

    })
    const data=await response.json()
    console.log(data,'delete')
    toast.success(data)
    navigate('/dashboard/allreservation')
}

// const register=async (name,email,password)=>{
//     const response=await fetch(`${BaseUrl}/user`,{
//         method:'POST',
//         headers:{"Content-Type":"application/json"},
//         body:{name,email,password}
        
//     })
//   const result= await response.json()
//   console.log(result)
// }


const register = async (name, email, password) => {
  const BaseUrl = "http://localhost:4000/cafe";
  try {
    const response = await fetch(`${BaseUrl}/Register`, {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const result = await response.json();
    // console.log(result);
    if(response.status===200){
  toast.success(result.message)
  navigate('/login')
    }else{
      toast.error(result.message)
    }
  
  // if (!response.ok) {
  //   // Show backend error message
  //   toast.error(data.message || "Registration failed");
  //   return;
  // }
  } catch (error) {
    console.error("Error:", error.message);
    toast.error(error.message)
  }
}
const Login=async (email,password)=>{
  console.log(email,password)
  try {
    const response= await fetch(`${BaseUrl}/login`,{
      method:"POST",
       headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email,password})

    })
    const result=await response.json()
    console.log(result)

    if(response.status === 200){
  toast.success(result.message)
    localStorage.setItem("role",result?.user?.role)
    localStorage.setItem("token",result?.token)
     navigate('/')
    }else{
       toast.error(result.message)
    }
  

   
   

  } catch (error) {
    toast.error(error.message)
    console.log(error)
  }
}

const logout=()=>{
   localStorage.removeItem("token");
  localStorage.removeItem("role");
  toast.success("Logout Successfully")
  // window.location.href = "/login";
  navigate('/login')
}
const createTables= async(tableNumber,capacity ,location,  )=>{
  try {
    const response=await fetch(`${BaseUrl}/createTable`,{
      method:"POST",
      body:JSON.stringify({tableNumber,capacity,location}),
       headers:{"Content-Type":"application/json"},
    })
    const result=await response.json()
        toast.success("table created")
        console.log(result)
  } catch (error) {
    console.log(error)
  }
}
const AllTable=async()=>{
  try {
    const response=await fetch(`${BaseUrl}/Tables`,{
      method:"GET",
    headers:{"Content-Type":"application/json"},
    })
    const result=await response.json()
    console.log(result)
    setAllTables(result)
        
  } catch (error) {
    console.log(error)
  }
}
const DeleteTable=async (id)=>{
    try {
    const response=await fetch(`${BaseUrl}/deleteTable/${id}`,{
      method:"DELETE",
    headers:{"Content-Type":"application/json"},
    })
    
      if(response.status===200){
        toast.success("delete successfuly")
        AllTable()

      }else{
        toast.error("delete failed")
      }
    // const result=await response.json()
    // console.log(result)
      
  } catch (error) {
    console.log(error)
    toast.error("delete failed please try-again")
  }
}





useEffect(()=>{
    // allReservations()
    // userReservation()
    AllTable()
    // console.log(allTables)
},[])
// console.log(detailReservation,'ok revation on it')


console.log(ReservationAll,'from context')

    return <MainContext.Provider value={{setReservation,createReservation,allReservations,ReservationAll,userReservation,detailReservation,RemoveReservation,register,Login,logout,createTables,allTables,AllTable,DeleteTable}}>{children}</MainContext.Provider>
}                                                                       


export const ContextData=()=>useContext(MainContext)
