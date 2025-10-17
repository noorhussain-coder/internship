import { Order } from "../Model/Order.js"

// Order.find().populate("products.product").populate("user")
export const OrderCreated=async (req,res)=>{

    try {
        
const {cartPayload,totalprice,totalitem}=req.body
 const userId = req.user.id
const products=cartPayload.map(item=>({
    product:item.id,
    quantity:item.qty,}))
const createOrder=await Order.create({
user:userId,
products,
total:totalprice,
totalItem:totalitem
})    

res.status(201).json({ success: true,createOrder})
    } catch (error) {
        console.log(error)
    }
}
export const Orders=async(req,res)=>{

    try {
     const OrdersProducts=   await Order.find().populate("products.product").populate("user","-password")
     res.status(200).json({OrdersProducts})
    } catch (error) {
        res.status(500).json("server error")
    }
}
export const UpdateStatus=async (req,res)=>{
try {
        const {id}=req.params
    const update=await Order.findOneAndUpdate({_id:id},{ status:"completed"},{new:true})
    res.json(200).json({message:"status Updated "})
} catch (error) {
    res.status(500).json('server error')
}
}