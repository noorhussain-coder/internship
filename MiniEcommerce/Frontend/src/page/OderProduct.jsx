import React, { useEffect } from 'react'
import { ContextData } from '../Context/Context'
import {Link} from 'react-router-dom'

const OderProduct = () => {
const {allOrder,UpdateProducts,AllOrders}=ContextData()
useEffect(()=>{
  AllOrders()
},[])

  return (
    <div className='h-screen w-full overflow-auto'>
           <h1><Link to='/dashboard'>back</Link></h1>
<h2 className='text-2xl font-bold mb-2 '> view Orders</h2>
   <div class="p-6">
  <table class="min-w-full border border-gray-200 shadow-md rounded-md overflow-hidden">
    <thead class="bg-gray-100 text-gray-700">
      <tr>
        <th class="text-left px-4 py-2 border-b">username</th>
        <th class="text-left px-4 py-2 border-b">email</th>
        <th class="text-left px-4 py-2 border-b">Total Item</th>
        <th class="text-left px-4 py-2 border-b">total price</th>
        <th class="text-left px-4 py-2 border-b">Status</th>
        <th class="text-left px-4 py-2 border-b">update Status</th>
      </tr>
    </thead>
    <tbody class="bg-white">
   {
    allOrder?.OrdersProducts
?.map((product,index)=>{
        return <tr class="hover:bg-gray-50" key={index}>
             <td class="px-4 py-2 border-b">{product?.user?.username}</td>
             <td class="px-4 py-2 border-b">{product?.user?.email}</td>
             <td class="px-4 py-2 border-b">{product?.totalItem}</td>
        <td class="px-4 py-2 border-b">{product?.total}</td>
        <td class="px-4 py-2 border-b">{product?.status}</td>
             <td class="px-4 py-2 border-b"><button 
             onClick={()=>UpdateProducts(product?._id)}
             className='bg-gray-800 text-white  px-3 rounded-xl cursor-pointer text-xl '>update</button></td>
        </tr>
    })
   }
    
 
  </tbody>
</table>
        </div>
    </div>
  )
}

export default OderProduct