import { createContext, useContext } from "react";
import axios from'axios'
import { useState } from "react";
import { Navigate } from "react-router-dom";


const MainContext=createContext()
export const ContextProvider=({children})=>{
const baseUrl='http://localhost:4000/ecom'
const [productsall,setProductsAll]=useState([]) 
const [loader,setloader]=useState(false)
const [allOrder,setAllOrder]=useState([])
const [user,setUser]=useState('')

const createProduct=
//  async (title,description,price,stock,image)=>{
 async ( formData)=>{
   try {
     const resposne= await axios.post(`  ${baseUrl}/createproduct`, formData,
   {
         headers: {
    "Content-Type": "multipart/form-data"
  }
   }
     )
     const result= resposne.data
     console.log(result)

   } catch (error) {
    console.log(error)
   }
}
// const getProduct = async () => {

//   try {
//     setloader(true)
//     const response = await axios.get('http://localhost:4000/ecom/allproducts');
//     const result = response.data;
//  setProductsAll(result)
//     setloader(false)
//     console.log(result,'ANY RESULT');
//   } catch (error) {
//     console.error('Error fetching products:', error);
//   }
// };
const getProduct = async () => {
  try {
     setloader(true)
    const response = await fetch('http://localhost:4000/ecom/allproducts',{
      method:"GET",
       headers:{"Content-Type":"application/json"}
    });
    const result =await response.json();
     setProductsAll(result)
      setloader(false)

  } catch (error) {
    console.error('Error fetching products:', error);
  }
};

const DeleteProduct=async(id)=>{
  try {
  const response  =  await fetch(`http://localhost:4000/ecom/delete/${id}`,{
    method:"DELETE",
    headers:{"Content-Type":"application/json"}
  })
await getProduct()
  const result=await response.json()
  console.log(result.message)
  } catch (error) {
    console.log(error)
  }
}
const Register=async(username,email,password)=>{
  try {
    const response=await fetch('http://localhost:4000/ecom/register',{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({username,email,password})
    })
    const result=await response.json()
     console.log(result)
  } catch (error) {
    console.log(error)
  }
}
const Login=async(email,password)=>{
  try {
    const response=await fetch('http://localhost:4000/ecom/login',{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      credentials:"include",
      body:JSON.stringify({email,password})
    })
    const result=await response.json()
 console.log(result)
 setUser(result?.user)
 if(result){
  localStorage.setItem("user",result?.user?.role)
  localStorage.setItem("loggedin","true")
  
  // window.location.reload()
    window.location.href = "/";

 }
  } catch (error) {
    console.log(error)
  }
}
const Logout=async()=>{
  try {
    const response=await fetch('http://localhost:4000/ecom/logout',{
      method:"GET",
      headers:{"Content-Type":"application/json"},
      credentials:"include",
    })
    const result=await response.json()
 console.log(result)

 if(result){
  localStorage.removeItem("user")
  localStorage.removeItem("loggedin")
    window.location.reload()

 }
  } catch (error) {
    console.log(error)
  }
}

const checkout=async(addCart,totalprice,totalitem)=>{
  try {

          const cartPayload =addCart.map(item => ({
      productId: item.id,
      quantity: item.qty
    }));
    console.log(cartPayload,'payload item ')
    
     const response=await fetch('http://localhost:4000/ecom/ordercreated',{
      method:"POST",
      headers:{"Content-Type":"application/json",
      },
      credentials: "include",
      body:JSON.stringify({cartPayload,totalprice,totalitem})
     })
 const result= await response.json()
 console.log(result)
  } catch (error) {
    
  }
}
const AllOrders=async ()=>{
  try {
    const response=await fetch('http://localhost:4000/ecom/orders',{
     method:"POST", 
    headers:{"Content-Type":"application/json"},
    credentials:"include",
    })
    const result=await response.json()
  console.log(result)    
  setAllOrder(result)
  } catch (error) {
    console.log(error)
  }
}
// AllOrders()

const UpdateProducts=async (id)=>{
  try {
    const response=await fetch(`http://localhost:4000/ecom/orderupdate/${id}`,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    credentials:"include",
    })
    const result=await response.json()
    if(result){
      await  AllOrders()
    }

  } catch (error) {
    console.log(error)
  }
}
// getProductsAll()
// checkout()
    return <MainContext.Provider value={{createProduct,getProduct,setProductsAll,productsall,loader,DeleteProduct,Register,Login,checkout,UpdateProducts,allOrder,UpdateProducts,AllOrders,user,Logout}}>{children} </MainContext.Provider>
}
export const  ContextData=()=>useContext(MainContext)