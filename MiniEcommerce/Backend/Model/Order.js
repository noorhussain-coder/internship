import mongoose from "mongoose";


const orderSchema=mongoose.Schema({
    user:{type:mongoose.Schema.ObjectId,ref:"User"}
    ,products: [
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    quantity: { type: Number, required: true, default: 1 }
  }
],
    total:{type:Number,required:true},
    totalItem:{type:Number,required:true},
    status:{type:String,enum:['pending','completed'],default:'pending'},

     
    
}, { timestamps: true })
export const Order=mongoose.model('Order',orderSchema)