// const password=SG5aJ2Ku0xg8C8cp

import mongoose from "mongoose"

export const ConnectDb =  ()=>{
try {
        const URI='mongodb+srv://noorhussainhingoro:SG5aJ2Ku0xg8C8cp@cluster0.c3gzaya.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'

   mongoose.connect(URI).then(()=>{console.log('connectDb')})
} catch (error) {
    console.log(error.message)
}
}