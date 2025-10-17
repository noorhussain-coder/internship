import React, { useEffect, useState } from 'react'
import { ContextData } from '../../Context/Context'
import { Link } from 'react-router-dom'

const CreateEvent = () => {
const {CreateEvent}=ContextData()
const [title,setTitle]=useState('')
const [maxParticipants,setMaxParticipants]=useState('')
const [description,setDescription]=useState('')
const [date,setDate]=useState('')
const submitHandler=(e)=>{
e.preventDefault()
  CreateEvent(title,description,date,maxParticipants)
}


  return (
   <>
     <Link className='text-xl' to={'/dashboard'}>back</Link>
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
          required
          />
   
        </div>
        <div className='flex flex-col' >
                 <label className='text-xl font-bold py-3' htmlFor="">description</label>
          <input type="text" placeholder='Enter description' 
          className=' p-3 border-3  rounded-xl'
          onChange={(e)=>setDescription(e.target.value)}
           required
          />
        </div>
        <div className='flex flex-col' >
          <label className='text-xl font-bold py-3 w-full ' htmlFor="">date</label>
          <input type="date" placeholder='Enter Data' 
          className=' p-3 border-3  rounded-xl' 
          onChange={(e)=>setDate(e.target.value)}
           required
          />
        </div>
        <div className='flex flex-col' >
          <label className='text-xl font-bold py-3 w-full ' htmlFor="">maxParticipants</label>
          <input type="text" placeholder='Participant' 
          className=' p-3 border-3  rounded-xl'
          onChange={(e)=>setMaxParticipants(e.target.value)}
           required
          />
        </div>
        <div>
          <button  className='text-xl font-bold py-4 my-5 bg-blue-600 text-white w-full cursor-pointer  ' type='submit'> Submit</button>
        </div>
      
      </form>

      </div>
          </div>
   </div>
   </>
   )
}

export default CreateEvent