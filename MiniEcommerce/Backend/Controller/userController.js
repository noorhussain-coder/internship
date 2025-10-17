import bcrypt from'bcryptjs'
import { User } from '../Model/User.js'
import jwt from 'jsonwebtoken'
// aCf8YYdbHyHdPuCu
export const Register=async(req,res)=>{
const {username,email,password}=req.body

if(!username||!email||!password){
    return res.status(401).json({message:'please filled all the flied'})
}
const alreadycreated=await User.findOne({email})
if(alreadycreated){
    return res.status(401).json({message:'user already created use another email'})
} 
const salt=await bcrypt.genSalt(10)
const hashpassword=await bcrypt.hash(password,salt)
const createdUser=await User.create({
    username,
    email,
    password:hashpassword
})
res.status(200).json({message:'created user',  createdUser})

}

export const Login=async (req,res)=>{
const {email,password}=req.body
if(!email||!password){
    return res.status(401).json({message:"please provide all filed"})
}
const user= await User.findOne({email})
if(!user){
    return res.status(401).json({message:"User not found use another email and password"})
}
const comparepassword=await bcrypt.compare(password,user.password)
if(!comparepassword){
    return res.status(401).json({message:"User not found use another email and password"})
}
const token= jwt.sign({id:user._id,role:user.role},'anybuffercoludbe',{})
res.cookie('token',token,{  httpOnly: true,
    secure: false})
 res.status(200).json({user:{id:user._id,email:user.email,name:user.username,role:user.role},message:"Sucessfuly login"})
}
export const Logout=async (req,res)=>{
    try {
        res.cookie("token","").status(200).json({message:"succesfully Logout"})
        
    } catch (error) {
        res.status(500).json("server error")
    }
}