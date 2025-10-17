import React, { useState } from 'react'
import { ContextData } from '../Context/Context'

const CreateTable = () => {
   
const [tableNumber, setTableNumber] = useState('')
const [capacity, setCapacity] = useState('')
const [location, setLocation] = useState('')
const locations=["add-location","indoor","outdoor"]
const {createTables}=ContextData()
  const handleSubmit=(e)=>{

    e.preventDefault()
   createTables(tableNumber,capacity,location)
    

  }
  return (
    <div className=''>
      <div className='flex   h-screen flex-col justify-center items-center'> 
        <div className=' '>
          <h2 className='text-3xl  text-gray-900 font-bold'>Create-Table</h2>
        </div>
        <div className='w-250'>
          <form onSubmit={handleSubmit}
          className='bg-gray-100 p-20 space-y-7'
          >
         
            <div className='flex flex-col p-2  '>
              <label htmlFor="" className='md:text-2xl text-xl uppercase font-bold  '>TableNumber</label>
              <input type="text"

              required 
              onChange={(e)=>setTableNumber(e.target.value)}
             className='p-2 text-xl  ' 
             placeholder='Table Number'
             />
            </div>
            <div className='flex flex-col p-2 '>
              <label htmlFor="" className='md:text-2xl text-xl uppercase font-bold '>capacity</label>
              <input type="text" 
              onChange={(e)=>setCapacity(e.target.value)}
              className='p-2 text-xl '
              placeholder='capacity'
              required/>
            </div>
           <div><label className='text-xl font-bold mx-2'>Location:</label>
            <select name="location" value={location} required  onChange={(e)=>setLocation(e.target.value)}  >
            {
                locations.map((value,index)=>{
                    return <option   key={index} value={value}>{value}</option>
                })
            }</select></div>
            <button type='submit' className='bg-blue-700 p-2  w-full text-xl text-white rounded-xl'>Submit</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateTable