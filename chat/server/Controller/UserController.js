import { User } from "../Model/User.js"
import bcrypt from 'bcryptjs'



export const Register=async(req,res)=>{
    try {
        const {username,email,password}=req.body
        if(!username||!email||!password){
          return  res.status(401).json({message:"please fill all the field "})
        }
        const usercreated=  await User.findOne({email})
        if(usercreated){
              return res.status(401).json({message:'user already created use and other email'})
         
        }
const salt= await bcrypt.genSalt(10)
const hashpassword=await  bcrypt.hash(password,salt)
    const created= await User.create({
        username,email ,password:hashpassword
    })
res.status(200).json({created})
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
        const user=await User.findOne({email})
        if(!user){
            res.status(401).json({message:"email and password wrong try-again"})
        }
        const mathPassword=await bcrypt.compare(password,user.password)
        if(!mathPassword){
            res.status(401).json({message:'email and password  wrong  please try-again'})
        }
        res.status(200).json({message:'login successfuly',user})

        // res.status(200).json({user})
    } catch (error) {
        console.log(error.message)
        res.json({error:error.message})
    }
}