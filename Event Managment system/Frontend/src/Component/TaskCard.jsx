import React from 'react'
import { ContextData } from '../Context/Context'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const TaskCard = ({ event}) => {
  const {DeleteEvent,GetEvent}=ContextData()
  console.log(event,'card')
 const handleDelete=()=>{
  DeleteEvent(event?._id)
 GetEvent()
 }
  return (
    <div>
        <div className='p-3 shadow-2xl my-10d mx-8 w-100 h-60   space-y-3 rounded-xl relative text-xl hover:scale-110 transition-all ease-out duration-500  '>
            <p >  Name: <span>{event?.title}</span>  </p>
            <p>Description: <span>{event?.description.slice(0,20)}...</span> </p>
           <p> date: <span>{event?.createdAt}</span></p>
           <p> maxParticipants: <span>{event?.
maxParticipants}</span></p>
         <div className='right-0   absolute  px-3'>  <button  className='bg-red-500 text-white p-2 mx-2 rounded-xl text-xl hover:cursor-pointer'
         onClick={handleDelete}
         >Delete  </button></div>
         <div className=' flex   left-0  absolute  px-3'>  <button  className='bg-blue-600 text-white p-2 mx-2 rounded-xl text-xl hover:cursor-pointer'><Link to={`/updateEvent/${event._id}`}>update</Link></button>
         <Link to={`/eventdetails/${event._id}`}>  <button className='bg-blue-600 text-white p-2 mx-2 rounded-xl text-xl hover:cursor-pointer'>details</button></Link>
         </div>
        </div>
    </div>
  )
}

export default TaskCard