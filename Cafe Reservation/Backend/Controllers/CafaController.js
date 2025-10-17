
import {Reservation} from '../Models/Reservation.js'
import { Tables} from "../Models/Table.js";
// import Admin from "../Models/Admin.js";
// import Admin from '../Models/Admin.js'
import jwt from 'jsonwebtoken'
 import bcrypt from 'bcryptjs'
 import { Admin} from '../Models/Admin.js'

export const AdminRoute=async(req,res)=>{
    try {
        const {name,email,password}=req.body
        if(!name||!email||!password){
          return  res.status(401).json({message:"please fill all the field "})
        }
        const usercreated=  await Admin.findOne({email})
        if(usercreated){
              return res.status(401).json({message:'user already created use and other email'})
         
        }
const salt= await bcrypt.genSalt(10)
const hashpassword=await  bcrypt.hash(password,salt)
    const Admincreated= await Admin.create({
        name,email ,password:hashpassword
    })
res.status(200).json({Admincreated})
    } catch (error) {
      res.status(500).json({message:error.message})  
    }
}
export const Login=async(req,res)=>{
    try {
        const {email,password}=req.body

        if(!email||!password){
            res.status(401).json({message:'  please provide    email and password and  try-again'})
            return
        }
        const user=await Admin.findOne({email})
        if(!user){
            res.status(401).json({message:"email and password wrong try-again"})
        }
        const mathPassword=await bcrypt.compare(password,user.password)
        if(!mathPassword){
            res.status(401).json({message:'email and password  wrong  please try-again'})
        }
        const token= await jwt.sign({id:user._id,role:user.role},'anytoktenasdsf',{})
        console.log(token)
res.status(200).json({message:'login successfuly',token,user})

        // res.status(200).json({user})
    } catch (error) {
        console.log(error.message)
        res.json({error:error.message})
    }
}

// export const Login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     console.log(email, password);

//     if (!email || !password) {
//       return res.status(400).json({ message: 'Please provide email and password' });
//     }

//     const user = await Admin.findOne({ email });

//     if (!user) {
//       return res.status(401).json({ message: 'Invalid email or password' });
//     }

//     const matchPassword = await bcrypt.compare(password, user.password);
//     if (!matchPassword) {
//       return res.status(401).json({ message: 'Invalid email or password' });
//     }

//     const token = jwt.sign({ id: user._id, role: user.role }, 'anytoktenasdsf', {
//       expiresIn: '1d',
//     });

//     return res.status(200).json({
//       message: 'Login successfully',
//       token,
//       user: {
//         _id: user._id,
//         email: user.email,
//         role: user.role,
//       },
//     });

//   } catch (error) {
//     console.log('Login error:', error.message);
//     return res.status(500).json({ message: 'Server error. Please try again later.' });
//   }
// };
export const TableRoute= async(req,res)=>{
   
try {
     const    { tableNumber,capacity,location,isAvailable}= req.body
if(! tableNumber||!capacity||!location){
    res.status(400).json('please fill all field')
    return
}
const createdTable=await Tables.create({
    tableNumber,
    capacity,
    location,
    // isAvailable,
})
res.status(200).json({createdTable})
 

} catch (error) {
    res.status(500).json("server error")
    console.log(error.message)
}

}
// read
export const AllTables=async(req,res)=>{
try {
    const tables= await Tables.find()
res.status(200).json({tables})
} catch (error) {
   res.status(500).json(error.message) 
}
}
export const DeleteTable=async(req,res)=>{
    try {
        await Tables.findOneAndDelete({_id:req.params.id})
    res.json("Delate Table").status(200)

    } catch (error) {
        res.status(404).json(error.message)
    }
}
// reservation
// create
export const reservationRoute=async(req,res)=>{
   try {
      const {name,phone,guests,date,time,tableNumber}=req.body
      if(!name||!phone ||!guests||!date||!time||!tableNumber){
        res.status(404).json("Please provide all fieled")
        return 
      }
    
    const tableDoc=await Tables.findOne({ tableNumber})
    // console.log(tableDoc)
      const reservationCreated=await Reservation.create({
        name,phone,guests,date,time,
        table:tableDoc._id })
    // res.status(200).json({reservationCreated})
const populatedReservation = await Reservation.findById(reservationCreated._id).populate("table");
  
    res.status(200).json({ reservation: populatedReservation }); 
   } catch (error) {
//    console.log(error.message)
res.status(500).json(error.message)
   }
}
// read
export  const AllReservation=async (req,res)=>{
    try {
         const Reservations = await Reservation.find().populate("table");
        // const Reservations=await Reservation.find()
        res.status(200).json(Reservations)     
    } catch (error) {
        res.status(500).json(error.message)
    }
} 
// update
export const UpdateReservation=async (req,res)=>{
try {
    // const {id}=req.params
const {name,phone,guests,date,time,tableNumber} =req.body
  const tableDoc=await Tables.findOne({ tableNumber:tableNumber})

const updateReservation=await Reservation.findOneAndUpdate({_id:req.params.id},{name,phone,guests,date,time,table:tableDoc._id},{new:true})
res.status(201).json({updateReservation})
    // let user=await userModel.findOneAndUpdate({_id:req.params.userid},{image,name,email},{new:true})
// updateReservation.push()

} catch (error) {
    
}
}
export const DeleteReservation=async(req,res)=>{
    try {
        const {id}=req.params
        const DeleteReservation=await Reservation.findOneAndDelete({_id:id})
        res.json('Delete Reservation')
    } catch (error) {
        res.status(500).json(error.message)
    }
}
