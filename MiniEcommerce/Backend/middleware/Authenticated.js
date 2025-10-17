import jwt from 'jsonwebtoken'
import { User } from '../Model/User.js'


export const isAuthenticated=async(req,res,next)=>{

    const token=req.cookies.token
    try {
        const decode= jwt.verify(token,'anybuffercoludbe') 
 
        const user=await User.findOne({_id:decode.id}).select('-password')
        if(!user){
            return res.status(401).json({message:'user not found'})

        }
         
        req.user=user
      
        next()
    } catch (error) {
               res.status(401).json('server error') 

        
    }
}