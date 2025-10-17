import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { ContextData } from '../Context/Context'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/CartSlice'

const DetailProduct = () => {
const {id}=useParams()
const {productsall, getProduct,UpdateProducts}=ContextData()
useEffect(()=>{
    //  getProduct()
},[])
console.log(productsall,'ther')
const product=productsall?.products
?.find((item)=>item._id===id)
console.log(product)
const dispatch=useDispatch()
// {id,title,price,qty:1 ,image,imageType}
  return (
    <div><div className=' max-w-max h-[100vh]  flex justify-around my-15'>
<div className='w-[400px]'>
<img src={`data:${product?.
imageType};base64,${product?.image}`} alt="" />
</div><div>
<div className=' shadow-2xl w-[600px]  gap-5 flex flex-col rounded-2xl p-4 px-3' >
   <div className='flex gap-3 items-center'> <h2 className='text-2xl font-bold'>Title:</h2> <p className='text-xl'>{product?.title}</p></div>
   <div className='flex gap-3 items-center' > <h2 className='text-2xl font-bold'>Description</h2> <p>{product?.description}</p></div>
   <div className='flex gap-3 items-center' > <h2 className='text-2xl font-bold'>Stock</h2> <p>{product?.stock}</p></div>
   <div className='flex gap-3 items-center' > <h2 className='text-2xl font-bold'>price</h2> <p>{product?.price}</p></div>
   <div className='flex gap-3 items-center' > <h2 className='text-2xl font-bold'>quantity</h2> <p>1</p></div>
   <div className='flex gap-3 items-center' > <button className='bg-blue-500 p-2 text-white text-xl' 
   onClick={()=>dispatch(addToCart({title:product.title , price:product?.price ,qty:1,imageType:product?.
imageType,image:product?.image}))}
   >Add To Cart</button>  </div>

</div>
</div>
        </div>
        
    </div>
  )
}

export default DetailProduct