import React, { useEffect } from 'react'
import { ContextData } from '../Context/Context'
import { Link } from 'react-router-dom'
                                               

const AllReservation = () => {
    const{allReservations,ReservationAll}= ContextData()
    console.log(ReservationAll,'allR')
   useEffect(()=>{
    allReservations()
   },[])
   if(ReservationAll.length<=0){
    return <div className='text-3xl font-bold  justify-center items-center flex mt-7'><h2>Any Reservation not Available</h2> </div>
   }
  return (
    <div className=' h-screen w-full overflow-auto '>
        <div>  <h2 className='text-2xl font-bold mb-2 ' >Reservations</h2>  </div> 
        <div>
   <table className='' >      <thead>
  <tr>
    <th>Name</th>
    <th>Guests</th>
    <th>Phone</th>
    <th>Time</th>
    <th>Table</th>
    <th> btn</th>
  </tr>
  </thead>
  <tbody>
       {ReservationAll.map((elem,value)=>{
        return  <tr key={value}>
    <td>{elem.name}</td>
    <td>{elem.guests}</td>
    <td>{elem.phone}</td>
    <td>{elem.time}</td>
    <td>{elem.table?.tableNumber}</td>
    
   
    <td><button
      className='bg-gray-700 text-white p-2'><Link to={`/dashboard/allreservation/${elem._id}`}>
        Details</Link></button></td>
   
  </tr> 

})}
  </tbody>
</table>
    
        </div>

    </div>
  )
}

export default AllReservation