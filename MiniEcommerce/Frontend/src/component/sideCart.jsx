import React, { useState } from 'react'
import Card from './Card'
import {MdClose} from 'react-icons/md'
import {FaCartPlus} from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ContextData } from '../Context/Context'
import { clearCart } from '../redux/CartSlice'
const SideCart = () => {
  const [active,setActive]=useState(false)
  const {checkout}=ContextData()
 
const dispatch=useDispatch() 
const addCart=useSelector((state)=>state.cart.cart)
const totalitem=addCart.reduce((totalQty,item)=>totalQty+item.qty,0)
const totalprice=addCart.reduce((totalQty,item)=>totalQty+item.qty*item.price,0)

  return (
 <div>
     <div 
    className={`w-[250px] bg-gray-100   z-300  h-full fixed top-0 right-0 lg:w-[20vw] m-1 px-3 py-1
      ${active ?(' translate-x-0 '):('translate-x-full') }
     `}
    >

      <div>
       <div className=' flex justify-between my-2'>
         <h2>Cart</h2>
        <button className='hover:bg-green-500 '><MdClose onClick={()=>setActive(!active)}/></button>
       </div>
        <div className='flex  flex-col gap-3'>
        {
          addCart?.map((product,key)=>{
            return <Card  key={key} product={product}  />
          })
        }
          
        </div >
        <div className='fixed bottom-10 px-4  w-full bg-gray-200' >
          <p className='text-xl font-bold'>Total Item  <span>{totalitem}</span></p>
          <p className='text-xl font-bold'>Price <span>{totalprice}</span></p>
         
           <div>
           <Link to={'/sucess'}>  <button className='bg-green-600  absolute w-full text-2xl font-bold text-white hover:cursor-pointer '
             onClick={()=>{checkout(addCart,totalprice,totalitem),dispatch( clearCart())}}
             >Order</button></Link>
           </div>
         
        </div>
      </div>
    </div>
<FaCartPlus className='absolute  top-10 right-10  text-2xl  h-8 rounded-xl cursor-pointer hover:text-green-500    '
onClick={()=>setActive(!active)}
/>
 </div>
  )
}

export default SideCart