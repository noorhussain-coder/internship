import React from 'react'
import TaskCard from '../Component/TaskCard'
import { ContextData } from '../Context/Context'
import { useEffect } from 'react'

const Task = () => {
  const {GetEvent,allevent}=ContextData()
useEffect(()=>{
   GetEvent()
},[])
// console.log(allevent,'do')
// console.log(allevent?.events,'ok')
  return (
  <div className='  container mx-auto px-4  '>

      <div className=' flex flex-wrap gap-4'>
        {
        allevent?.events?.map((event,index)=>{
          return <TaskCard key={index}  event={event}  />
        })
       } 
       
    </div>
  </div>
  )
}

export default Task