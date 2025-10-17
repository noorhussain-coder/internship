import React, { useEffect } from 'react'
import { ContextData } from '../Context/Context'
import { Link, useParams } from 'react-router-dom'
import { MdOutlineArrowBack } from 'react-icons/md'
// import {} from ''
export const UserReserve = () => {
    const {userReservation,detailReservation,RemoveReservation}=ContextData()
    const {id}=useParams()
    console.log(id)
    
    
    // userReservation(id)
    useEffect(()=>{
        userReservation(id)
      
    },[])
      console.log(detailReservation,'detail on main')
  return (
    <div className='flex flex-col'>
      <div><button className='bg-gray-900 text-white font-bold p-2 m-1 px-3 rounded-xl'><Link to={'/dashboard/allreservation'}> <MdOutlineArrowBack className='text-2xl '/>  </Link></button></div>
    <div className='justify-center items-center flex'><h2 className='text-2xl  font-bold'>Reservation Detail</h2></div>
     <div className='bg-gray-600  flex w-full h-150 justify-around pb-4 '>
       <div className=' flex flex-col justify-center w-full  bg-gray-900 text-white  mx-20 mt-10 space-y-3  rounded-2xl py-5 px-5  h-130'>
        <div className='flex justify-between text-xl  '><p className='font-bold text-2xl '>Name</p> <span>{detailReservation?.name}</span> </div>
        <div className='flex justify-between text-xl '><p>guest</p> <span>{detailReservation?.guests}</span> </div>
        <div className='flex justify-between text-xl '><p>guest</p> <span>{detailReservation?.phone}</span> </div>
        <div className='flex justify-between text-xl '><p>phone</p> <span>{detailReservation?.status}</span> </div>
        <div className='flex justify-between text-xl '><p>Date</p> <span>{detailReservation?.date.split('T')[0]}</span> </div>
        <div className='flex justify-between text-xl '><p>Status</p> <span>{detailReservation?.status}</span> </div>
        <div className='flex justify-between text-xl '><p>time</p> <span>{detailReservation?.time}</span> </div>
        <div className='flex justify-between text-xl  '><p>created Order</p> <span>Date{detailReservation?.createdAt.split("T")[0]}</span> <span>Time  {detailReservation?.createdAt.split("T")[1].split('.')[0]}</span> </div>
 <div className=' flex flex-col text-xl  space-y-3 '>
          <p>Table-Number  <span>{detailReservation?.table?.tableNumber}</span></p>
          <p>Table-capacity  <span>{detailReservation?.table?.capacity}</span></p>
          <p>Table-location  <span>{detailReservation?.table?.location}</span></p>
          <p>Available  <span>{detailReservation?.table?.isAvailable}</span></p>
           <button
      className='bg-gray-700 text-white p-2 cursor-pointer'
      onClick={()=>RemoveReservation(detailReservation?._id)}
      >
        Remove</button>
        </div>
      </div>
      {/* <div className='flex flex-col justify-center w-full  bg-gray-900 text-white  mx-20 mt-10 space-y-3  rounded-2xl py-5 px-5'>
        <h2>Table Detail</h2>
        <div className=' flex flex-col '>
          <p>Table-Number  <span>{detailReservation?.table?.tableNumber}</span></p>
          <p>Table-capacity  <span>{detailReservation?.table?.capacity}</span></p>
          <p>Table-location  <span>{detailReservation?.table?.location}</span></p>
          <p>Available  <span>{detailReservation?.table?.isAvailable}</span></p>
        </div>
      </div> */}
     </div>
    </div>
  )
}
