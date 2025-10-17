import mongoose from "mongoose";



const eventSchema=mongoose.Schema({

title:{type:String,required:true  },
description :{type:String},
date:{type:Date,required:true },
maxParticipants :{type:Number,required:true},
participants:[
       {
   user:   {type: mongoose.Schema.Types.ObjectId,
      ref: 'User'} }
]


},{ timestamps: true })

export const Event=mongoose.model("Event",eventSchema)