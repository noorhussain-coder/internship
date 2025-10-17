import React, { useEffect } from 'react'
import { ContextData } from '../Context/Context'
import {Link} from 'react-router-dom'

const ViewProduct = () => {
const {productsall,getProduct,DeleteProduct}=ContextData()
useEffect(()=>{
    getProduct()
},[])
console.log(productsall,'view poducts')
  return (
    <div className='h-screen w-full overflow-auto'>
           <h1><Link to='/dashboard'>back</Link></h1>
<h2 className='text-2xl font-bold mb-2 '> view Product</h2>
   <div class="p-6">
  <table class="min-w-full border border-gray-200 shadow-md rounded-md overflow-hidden">
    <thead class="bg-gray-100 text-gray-700">
      <tr>
        <th class="text-left px-4 py-2 border-b">image</th>
        <th class="text-left px-4 py-2 border-b">Title</th>
        <th class="text-left px-4 py-2 border-b">price</th>
        <th class="text-left px-4 py-2 border-b">stock</th>
        <th class="text-left px-4 py-2 border-b">delete</th>
      </tr>
    </thead>
    <tbody class="bg-white">
   {
    productsall?.products?.map((product,index)=>{
        return <tr class="hover:bg-gray-50" key={index}>
            <td> <img className='w-[50px]' src={`data:${product?.
imageType};base64,${product?.image}`} alt="" /></td>
             <td class="px-4 py-2 border-b">{product?.title}</td>
             <td class="px-4 py-2 border-b">{product?.price}</td>
             <td class="px-4 py-2 border-b">{product?.stock}</td>
             <td class="px-4 py-2 border-b"><button 
             onClick={()=>DeleteProduct(product?._id)}
             className='bg-gray-800 text-white  px-3 rounded-xl cursor-pointer text-xl '>Del</button></td>
        </tr>
    })
   }
    
 
  </tbody>
</table>
        </div>
    </div>
  )
}

export default ViewProduct