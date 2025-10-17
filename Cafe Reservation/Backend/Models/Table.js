import mongoose from "mongoose";

const tabelSchema=mongoose.Schema({
    tableNumber:{type:Number,required:true},
    capacity:{type:Number,required:true},
    location:{type:String,enum:['indoor','outdoor'],default:"indoor"},
    isAvailable:{type:Boolean,},


})
export const Tables =mongoose.model('Table',tabelSchema)
                                                                                    