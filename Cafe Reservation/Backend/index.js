import express from "express"
import cors from 'cors'
import { Database } from "./Config/Db.js"
import route from "./Routes/CafeRoutes.js"


const app=express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
// app.use(cors())
// Enable CORS for all routes

// to allow specific origins:
app.use(cors({
  origin: 'http://localhost:5173',   // your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}))
// app.get('/',(req,res)=>{
//     console.log('run server')
//     res.send('ok all')
// })
 Database()
app.use('/cafe',route)
const PORT=4000;
app.listen(PORT,()=>{
    console.log('run on 4000')
})


