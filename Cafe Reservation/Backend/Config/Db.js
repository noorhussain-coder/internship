import mongoose from "mongoose";

// const URi='mongodb+srv://noorhussainhingoro:ow6FL484x97Sz9ii@cluster0.ynijsst.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
export const Database=()=>{
    try {
        const URi='mongodb+srv://noorhussainhingoro:ow6FL484x97Sz9ii@cluster0.ynijsst.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
const Database=mongoose.connect(URi).then(()=>{console.log('connectDb')})
    } catch (error) {
        console.log(error.message)
    }
}