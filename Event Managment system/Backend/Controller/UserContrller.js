import { User } from "../Model/UserModel.js"
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const Register=async(req,res)=>{
const  {name,email,password}=req.body
try {
  const alreadyCreated=await  User.findOne({email})
  if(alreadyCreated){
  res.status(400).json({message:"User Already created please try an other Email"})
    return
  }
  const Salt= await  bcrypt.genSalt(10)
  const hashPassword=await bcrypt.hash(password,Salt)
  const userCreated=await User.create({
    name,email,password:hashPassword
  })
  res.status(200).json({userCreated})  
} catch (error) {
    res.status(500).json({error:"server error"})
}

} 

export const Login= async(req,res)=>{
    try {
        const {email,password}=req.body;
        console.log(email,password,'ok')
        if(!email||!password){
            res.status(400).json({message:"please povide all  fileds"})
              return  
        }
        const user=await User.findOne({email})
        if(!user){
res.status(400).json({message:"email and password does not Match"})
            return
        }
        const MatchPassword=await bcrypt.compare(password,user.password)
        if(!MatchPassword){
            res.status(400).json({message:"email and password does not Match"})
            return  }
            const token=await jwt.sign(  { id: user._id, role: user.role },"anykeyaddabcda",{expiresIn:"1d"})
          res.cookie('token',token,{  httpOnly: true,
    secure: false})
            res.status(200).json({user:{id:user._id,name:user.name,email:user.email,  role: user.role}} )

    } catch (error) {
        res.status(500).json({error:"server error"})
    }
}

export  const UserLogin=(req,res)=>{
   res.status(200).json({ user: req.user });
} 

export const isAuthenticated =async(req,res,next)=>{
const token=req.cookies.token

try {
    const decoded=await  jwt.verify(token,'anykeyaddabcda')                                                                                                                                            
    console.log(decoded)
 const user=   await User.findById(decoded.id).select('-password')
 if(!user){
    return res.status(401).json({})
 }
req.user=user

    next()


} catch (error) {
    return res.status(401).json({message:'invalid token'})
}
}