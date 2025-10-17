import React from 'react'
import { ContextData } from '../../Context/Context'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useEffect } from 'react'

const UpdateEvent = () => {
const {id} =useParams()
const {allevent,GetEvent}=ContextData()
console.log(allevent?.events,'data')
useEffect(()=>{
  GetEvent()
},[])
const product=allevent?.events?.find((elemt)=>id===elemt._id)
console.log('product',product)


  const {UpdateEvent}=ContextData()
  const [title,setTitle]=useState(product?.title)
  const [maxParticipants,setMaxParticipants]=useState(product?.maxParticipants)
  const [description,setDescription]=useState(product?.description)
  const [date,setDate]=useState(product?.date)
  const submitHandler=(e)=>{
  e.preventDefault()
   UpdateEvent(id,title,description,date,maxParticipants)
  }
  
  
    return (
       <div className=' justify-center flex items-center my-10'>
       <div className='flex w-[500px]    flex-col justify-center items-center     shadow-2xl'>
        <div className='w-full p-2 px-4'>
          <h2 className='text-3xl font-bold '>create Event</h2>
        <form onSubmit={submitHandler}
        className='flex flex-col gap-3 '
        >
         
          <div className='flex flex-col '>
            <label className='text-xl font-bold py-3'> title</label>
            <input type="text" placeholder='Enter your Name' 
            className='  p-3 border-3  rounded-xl '
            onChange={(e)=>setTitle(e.target.value)}
            value={title}
            required
            />
     
          </div>
          <div className='flex flex-col' >
                   <label className='text-xl font-bold py-3' htmlFor="">description</label>
            <input type="text" placeholder='Enter description' 
            className=' p-3 border-3  rounded-xl'
            onChange={(e)=>setDescription(e.target.value)}
             value={description}
             required
            />
          </div>
          <div className='flex flex-col' >
            <label className='text-xl font-bold py-3 w-full ' htmlFor="">date</label>
            <input type="date" placeholder='Enter Data' 
            className=' p-3 border-3  rounded-xl' 
            onChange={(e)=>setDate(e.target.value)}
             value={date}
             required
            />
          </div>
          <div className='flex flex-col' >
            <label className='text-xl font-bold py-3 w-full ' htmlFor="">maxParticipants</label>
            <input type="text" placeholder='Participant' 
            className=' p-3 border-3  rounded-xl'
            onChange={(e)=>setMaxParticipants(e.target.value)}
             required
              value={maxParticipants}

            />
          </div>
          <div>
            <button  className='text-xl font-bold py-4 my-5 bg-blue-600 text-white w-full cursor-pointer  ' type='submit'> Submit</button>
          </div>
        
        </form>
  
        </div>
            </div>
     </div>
     )
}

export default UpdateEvent