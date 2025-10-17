import mongoose, { mongo } from "mongoose";



const submissionSchema=mongoose.Schema({
    userId:{type:mongoose.Schema.ObjectId,ref:"User"},
    eventId:{type:mongoose.Schema.ObjectId,ref:"Event"},
    completed:{type:Boolean,default:false},
    submittedAt:{type:Date,default: Date.now}
})

export const Submisson=mongoose.model('Submission',submissionSchema)