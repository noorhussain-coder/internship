import cookieParser from "cookie-parser";
import express, { urlencoded } from "express";
import cors from 'cors'
import { ConnectDb } from "./Config/ConnectDb.js";
import route from "./Routes/Routes.js";
const app=express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(cors({origin:'http://localhost:5173',methods:['POST','GET','PUT','DELETE'],credentials:true}))
ConnectDb()
app.use('/ecom',route)
app.get('/',(req,res)=>{
    res.send('server running')
})
const PORT=4000
app.listen(PORT,()=>{
    console.log('running on 4000')
})