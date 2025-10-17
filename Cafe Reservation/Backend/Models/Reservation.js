import mongoose from 'mongoose'

const reservationSchema=mongoose.Schema({
    name:String,
    phone:Number,
    guests:Number,
    date:Date,
    time:String,
    table:{type:mongoose.Schema.ObjectId,ref:"Table",default:null},
    createdAt:{type:Date,default:Date.now},
    status:{type:String,enum:['booked','cancelled ','completed'],default:"booked"}
    

    
},)
export const Reservation  =   mongoose.model('Reservation',reservationSchema)