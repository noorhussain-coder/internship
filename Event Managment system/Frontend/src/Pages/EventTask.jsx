import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ContextData } from '../Context/Context'

const EventTask = () => {
     const {GetEvent,allevent}=ContextData()
    useEffect(()=>{
       GetEvent()
    },[])
    console.log(allevent?.events)
  return (
    <div>
         <Link className='text-xl' to={'/dashboard'}>back</Link>
        <div className='flex flex-col  justify-center items-center  my-3'>
<h2 className='text-3xl font-bold '>Event Task</h2>
<span className='bg-amber-400 h-[1px] w-full'></span>

        </div>
        <div>
        {
            allevent?.events?.map((event,index)=>{
                  return  <div  key={index}  className='flex flex-col  w-[300px] p-4 m-3 shadow-2xl  '>
                <h2>name: <span>{event?.title}</span></h2>
                <p>description: <span>{event?.description.slice(0,20)}...</span></p>
              <Link to={`/eventdetails/${event._id}`}>  <button className='w-full  bg-blue-600 rounded-xl text-white cursor-pointer my-2'>details</button></Link>
            </div>
            })
        }
        </div>

    </div>
  )
}

export default EventTask