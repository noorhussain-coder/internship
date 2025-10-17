import express from 'express'
import route from './Routes/Routes.js'
import { ConnectDb } from './Config/Db.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'


const app=express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.use(cors(
    {
        origin:'http://localhost:5173',
        methods:["GET","POST","PUT","DELETE"],
        credentials:true
    }

))
ConnectDb()
app.get('/',(req,res)=>{
    res.send('server running')
})
app.use('/ems',route)

const PORT=4000;
app.listen(PORT,()=>{
    console.log('running on 4000');
})
