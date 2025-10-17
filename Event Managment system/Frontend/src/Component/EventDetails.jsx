import React, { useEffect } from 'react'
import { ContextData } from '../Context/Context'
import { Link, useParams } from 'react-router-dom'

const EventDetails = () => {
     const {GetEvent,allevent}=ContextData()
   const {id}=useParams()
     useEffect(()=>{
      GetEvent()
   },[])
   console.log(allevent?.events)
 const task = allevent.events.find((elem) => elem?._id?.toString() === id?.toString());
console.log(task)

  return (
     <div className="container flex flex-col justify-center items-center">
  
      <h2 className="text-2xl font-bold uppercase my-4">Event Details</h2>
      <div className="my-4 shadow-2xl p-6 w-[800px] bg-white rounded-lg">
        <div className="flex gap-4 items-start mb-4">
          <h3 className="text-xl font-semibold">Title:</h3>
          <p>{task.title}</p>
        </div>

        <div className="flex gap-3 items-start mb-4">
          <h3 className="text-xl font-semibold">Description:</h3>
          <p className="text-gray-700">
            {task.description} 
          </p>
        </div>

        <div className="flex gap-3 items-center mb-4">
          <h3 className="text-xl font-semibold">Participants:</h3>
          <p>{task.maxParticipants}</p>
        </div>

        <div className="flex gap-3 items-center">
          <h3 className="text-xl font-semibold">Created At:</h3>
          <p>{task.createdAt?.split('T')[0]}</p>
        </div>
      </div>
    </div>
  )
}


// const EventDetails = () => {
//   const { GetEvent, allevent } = ContextData();
//   const { id } = useParams();

//   useEffect(() => {
//     GetEvent();
//   }, []);

//   const task = allevent?.events?.find((elem) => elem?._id?.toString() === id?.toString());

//   if (!task) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <p className="text-lg font-semibold text-gray-500">Loading event details...</p>
//       </div>
//     );
//   }

//   return (
 
//   );
// };
export default EventDetails