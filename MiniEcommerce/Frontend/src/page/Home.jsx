import React from 'react'
import ProductCard from '../component/ProductCard'
import SideCart from '../component/sideCart'
import {FaCartPlus} from 'react-icons/fa'
import { ContextData } from '../Context/Context'
import { useEffect } from 'react'
const Home = () => {
  const {productsall,getProduct,loader}=ContextData()

 useEffect(()=>{
     getProduct()
 },[])

if(loader){
  return <div className='text-2xl flex justify-center items-center'> Loading...</div>
}

  return (
 <div>
     <div className='flex justify-around  '>
        
      {/* <div className='flex flex-wrap justify-center'> */}
      <div className='flex flex-wrap justify-center flex-grow p-4'>
        {
          productsall?.products?.map((product,key)=>{
            return  <ProductCard key={key}
            
            
            title={product?.title} 
            description={product?.description} 
           imageType={product?.imageType} 
           image={product?.image} 
           id={product?._id} 
           price={product?.price} 
            
            />
          })
        }
       
   
      </div>
        </div>
         <div>

            <SideCart/>

        </div>
 </div>
  )
}

export default Home