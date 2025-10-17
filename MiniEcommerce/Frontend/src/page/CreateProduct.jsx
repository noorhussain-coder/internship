import React, { useRef, useState } from 'react'
import { ContextData } from '../Context/Context'
import { Link } from 'react-router-dom'

const CreateProduct = () => {
const {createProduct} =ContextData()
const [title,setTitle]=useState('')  
const [description, setDescription] = useState('')
const [price, setPrice] = useState('')
const [stock, setStock] = useState('')
const [image, setImage] = useState('')
const [category, setCategory] = useState('')
const imageInputRef = useRef(null);


const resetForm = () => {
  setCategory('');
  setDescription('');
  setImage('');
  setStock('');
  setTitle('');
  setPrice('');
    if (imageInputRef.current) {
    imageInputRef.current.value = ''; // Clear file input
  }
};

const handleSubmit=(e)=>{
        e.preventDefault()
const formData = new FormData();
formData.append("title", title);
formData.append("description", description);
formData.append("price", price);
formData.append("stock", stock);
formData.append("category", category);
formData.append("image", image);



        createProduct( formData)
    
 resetForm()

    }
  return (
    <div className=' h-max   flex  flex-col items-center justify-center '>
        <h1><Link to='/dashboard'>back</Link></h1>
        <div className='my-5 '>
            <h2 className='text-gray-800 font-bold text-3xl '>CreateProduct</h2>
        </div>

        <div>
            <form onSubmit={handleSubmit}
            className='flex flex-col gap-3 shadow-2xl  w-[500px]  p-3 '
            >
                <div className='gap-2 flex  w-full text-xl  flex-col '>
                    <label htmlFor="" className='font-bold'>Title:</label>
                    <input type="text"
                    className='p-2'
                    placeholder='title'
                    value={title} 
                    onChange={(e)=>setTitle(e.target.value)}
                    required
                    
                    />
                </div>
                <div className='gap-2 flex  text-xl  flex-col '>
                    <label htmlFor="" className='font-bold'>description</label>
                    <input type="text"   className='p-2' placeholder='description' 
                    value={description} 
                     onChange={(e)=>setDescription(e.target.value)}
                        required
                    />
                </div>
                <div className='gap-2 flex  text-xl  flex-col '>
                    <label htmlFor="" className='font-bold'>price</label>
                    <input type="text"   className='p-2' placeholder='price'
                    value={price} 
                     onChange={(e)=>setPrice(e.target.value)}
                        required
                    />
                </div>
                <div className='gap-2 flex  text-xl  flex-col  '>
                    <label htmlFor="" className='font-bold'>stock</label>
                    <input type="text"   className='p-2' placeholder='stock' 
                    value={stock} 
                     onChange={(e)=>setStock(e.target.value)}
                        required
                    />
                </div>
                <div className='gap-2 flex  text-xl  flex-col  '>
                    <label htmlFor="" className='font-bold'>category</label>
                    <input type="text"   className='p-2' placeholder='category'
                    value={category} 
                     onChange={(e)=>setCategory(e.target.value)}
                        required
                    />
                </div>
                <div className='gap-2 flex  text-xl  flex-col  '>
                    <label htmlFor="" className='font-bold'>Product image</label>
                    <input type="file"   className='p-2' placeholder='category'
                  ref={imageInputRef}
                     onChange={(e)=>setImage(e.target.files[0])}
                        required
                    />
                </div>
                <div className='flex  justify-center'>
                    <button type='submit' className='font-bold p-2 px-5 my-5 bg-blue-600 rounded-xl text-white  '>create PRoduct</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default CreateProduct