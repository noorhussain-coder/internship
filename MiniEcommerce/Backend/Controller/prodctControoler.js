import { Product } from "../Model/Product.js"


export const CreareProduct=async (req,res)=>{
// const avatarLocalPath = req.files?.avatar[0]?.path;
    const {title,description,price,stock}=req.body
    const base64Image = req.file.buffer.toString('base64');
    const imageType = req.file.mimetype; 
 try {
       const createProducts=await Product.create({
        title,
        description,
        price,
        stock,
        image:base64Image,
        imageType
    })
    res.status(200).json({  message:'product  created', createProducts})
 } catch (error) {
    res.status(500).json({message:'server error'})
 }

} 
export const GetAllProduct=async(req,res)=>{
   try {
   //        const page = parseInt(req.query.page) || 1;
   //  const limit = parseInt(req.query.limit) || 12;
   //  const skip = (page - 1) * limit;

const products = await Product.find();

      // const products =await Product.find()
      res.status(200).json({products})
   } catch (error) {
      res.status(500).json({message:'server error'})
   }
}


export const DeleteProduct=async (req,res)=>{
  const {id}=req.params
   try {
      const deleteproduct=await Product.findOneAndDelete({_id:id})
      res.status(200).json({deleteproduct,message:'delete'})
   } catch (error) {
      res.status(500).json({message:'server error'})
   }
}
export const UpdateProduct=async(req,res)=>{
   const {id}=req.params
  const {title,description,price,stock}=req.body
   try {
      const findproduct=await Product.findone({_id:id})
      if(!findproduct){
         return res.status(401).json({message:'product cloud not found'})
      }
      const createdProduct=Product.findoneAndUpdate({_id:id},{title,description,price,stock,image:req.file.buffer},{new:true})
      res.status(200).json({message:'product updated '})
   } catch (error) {
      res.status(500).json({message:'server error'})
   }
}


