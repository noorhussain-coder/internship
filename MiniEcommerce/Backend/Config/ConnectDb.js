import mongoose from "mongoose"
// aCf8YYdbHyHdPuCu

export const ConnectDb=async ()=>{

    await mongoose.connect('mongodb+srv://noorhussainhingoro:aCf8YYdbHyHdPuCu@cluster0.dnvecvy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0').then(()=>{console.log('connectDb')})
}