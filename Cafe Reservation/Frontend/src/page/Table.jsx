import React, { useEffect } from 'react'
import { ContextData } from '../Context/Context'
import { useState } from 'react'

const Table = () => {
  const {allTables,AllTable,DeleteTable}=ContextData()
  useEffect(()=>{
    AllTable()
  },[])
  return (
   <div className=' h-screen w-full overflow-auto '>
        <div>  <h2 className='text-2xl font-bold mb-2 ' >Reservations</h2>  </div> 
        <div>
   <table className='' >      <thead>
  <tr>
    <th>Table-Number</th>
    <th>location</th>
    <th>capacity</th>
    
    <th> btn</th>
  </tr>
  </thead>
  <tbody>
       {
       allTables?.tables?.map((elem,value)=>{
         return  <tr key={value}>
     <td>{elem?.
tableNumber}</td>
     <td>{elem?.location}</td>
   <td>{elem?.capacity}</td>

    
   
     <td>
      {/* <button className='bg-gray-700 text-white cursor-pointer  p-2'onClick={()=>setDeleteTableid(elem?._id)}>del</button> */}
      <button className='bg-gray-700 text-white cursor-pointer  p-2'onClick={()=>DeleteTable(elem?._id)}>del</button>
      
      </td>
    
  </tr> 

})} 
  </tbody>
</table>
    
        </div>

    </div>
  )
}

export default Table