import React from 'react'
import { ContextData } from '../Context/Context'
import { useState } from 'react'

const Reservation = () => {

  const[name,setName]=useState('')
  const [phone, setPhone] = useState('')
  const [guests, setGuests] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [tableNumber, setTableNumber] = useState('')
const {setReservation,createReservation}= ContextData()
const times=[  "0",'6pm','7pm','8pm']
const  tableNumbers=[ 0,1,2,3,4]
const handleSubmit=(e)=>{
  e.preventDefault()
    if (!name || !phone || !guests || !date || !time || !tableNumber) {
    alert("Please fill all fields!");
    return;}
// setReservation({name,phone,date,time,tableNumber,guests})

// console.log({name,phone,date,time,tableNumber,guests})
createReservation(name,phone,date,time,tableNumber,guests)
  }


  return (
    <div className='flex  h-screen items-center justify-center flex-col  pt-2 pb-10  rounded-3xl'>
      <div className='bg-gray-100 w-250  p-8 rounded-md  shadow-md'>
        <div className=' items-center justify-center mx-auto flex py-2'>
      <h2 className='text-3xl font-bold  ' >Booking reservation Table </h2>
      </div>
      <div className=''>
      <form onSubmit={handleSubmit}>
      <div className='flex flex-col p-3 space-y-1'>
        <label htmlFor="" className='uppercase font-bold '>name</label>
        <input type="text" placeholder='Enter Your Name' 
        onChange={(e)=>setName(e.target.value)}
        className='p-2 text-xl'
        required
        />
      </div>
      <div className='flex flex-col p-3 space-y-1'>
        <label htmlFor=""   className='uppercase font-bold '>Guests</label>
        <input type="text" placeholder='Enter Your Guests' onChange={(e)=>setGuests(e.target.value)}
        required
        className='p-2 text-xl'
        />
      </div>
      <div className='flex flex-col p-3 space-y-1'>
        <label htmlFor=""   className='uppercase font-bold '>Phone</label>
        <input type="text" placeholder='Enter Your Phone Number' onChange={(e)=>setPhone(e.target.value)}
          required
        />
      </div>
      <div className='flex flex-col p-3 space-y-1'>
        <label htmlFor=""   className='uppercase font-bold '>date</label>
        <input type="date" placeholder='Enter Your Name date' onChange={(e)=>setDate(e.target.value)}
          required
        />
      </div>
      <div className='flex flex-col p-3 space-y-1'>
        <label htmlFor=""   className='uppercase font-bold '>time</label>
<select value={time}  required onChange={(e)=>setTime(e.target.value)}>
  {times.map((value, index) => (
    <option key={index} value={value}>{value}</option>
  ))}
</select>
    
      </div>
      <div className='flex flex-col p-3 space-y-1'>
        <label htmlFor=""   className='uppercase font-bold '>table-Number</label>
       <select value={tableNumber} required  onChange={(e)=>setTableNumber(Number(e.target.value))}>
  {tableNumbers.map((value, index) => (
    <option key={index} value={value}>{value}</option>
  ))}
</select>
      </div>
      <button className='w-full bg-blue-500 text-white p-2 cursor-pointer'              type='submit'>Submit</button>
      </form>
      </div>
      </div>
    </div>
  )
}

export default Reservation