import jwt from 'jsonwebtoken'
import { User } from '../Model/UserModel'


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