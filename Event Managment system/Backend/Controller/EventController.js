import { Event } from "../Model/EventModel.js"
import { Submisson } from "../Model/SubmissionModel.js"



export const Eventcreate=async(req,res)=>{
    // try {
        const {title,description,date,maxParticipants,}  =req.body
        
   
//    if(!title||!description||!date||!maxParticipants) return res.status(400).json({message:"all filed show filled"})
    const event=await Event.create({title,description,date,maxParticipants})
   res.status(200).json({message:"created Event",event})


//     } catch (error) {
//         res.status(500).json({error:"server error"})
//     }
}
export const GetAllEvent=async(req,res)=>{
    try {
        const events=await Event.find()
        res.status(200).json({events})
    } catch (error) {
        res.status(500).json(error.message)
    }
}
export const DeleteEvent=async(req,res)=>{
    const {id}=req.params
    const deleteEvent=await Event.findOneAndDelete({_id:id})
    res.json(200).json("Deleted Event")
}
export const UpdateEvent=async(req,res)=>{
    const {title,description,date,maxParticipants,}  =req.body
    const {id}=req.params
    console.log(id)
    //  const updateEvent=await Event.findOneAndUpdate({_id:id.params},{title,description,date,maxParticipants,participant},{new:true})      
     const updateEvent=await Event.findOneAndUpdate({_id:id},{title,description,date,maxParticipants,},{new:true})      
    
     if (!updateEvent) {
      return res.status(404).json({ error: "Event not found" })
    }
     res.status(200).json(updateEvent)


}

 export const submit=  async (req,res)=>{
     const userId = req.user._id; // from token
  const{id}= req.params;
  console.log('user',userId,id)
  
const submits = await Submisson.create({userId, eventId:id, completed:true}) 
const participant=await  Event.findOneAndUpdate(
  { 'participants.user': req.user._id,  })

  res.status(200).json({submits})
 }