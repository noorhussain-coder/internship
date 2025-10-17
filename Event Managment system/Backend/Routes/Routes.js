import express from "express"
import { Login, Register, UserLogin,isAuthenticated } from "../Controller/UserContrller.js"
import { DeleteEvent, Eventcreate, GetAllEvent, submit, UpdateEvent } from "../Controller/EventController.js"



const route=express.Router()

route.post('/register',Register)
route.post('/login',Login)
route.post('/submit/:id',isAuthenticated, submit)
route.post('/createEvent',Eventcreate)
route.get('/getEvent',GetAllEvent)
route.delete('/deleteEvent/:id',DeleteEvent)
route.put('/updateEvent/:id',UpdateEvent)
// route.get('/me',isAuthenticated,UserLogin)


export default route