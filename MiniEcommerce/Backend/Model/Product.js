import mongoose from "mongoose";



const productSchema=mongoose.Schema({
    title:{type:String,required:true},
    description:{type:String,required:true},
    price:{type:Number ,required:true},
 image: String, // base64 string
  imageType: String, // e.g. 'image/jpeg'
    stock:{type:Number ,required:true}

})
export const Product=mongoose.model("Product",productSchema)