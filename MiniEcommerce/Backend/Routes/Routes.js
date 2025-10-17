import express from 'express'
import { Login, Logout, Register } from '../Controller/userController.js'
import { CreareProduct, DeleteProduct, GetAllProduct } from '../Controller/prodctControoler.js'
import { uploads } from '../middleware/upload2.js'
import { OrderCreated, Orders, UpdateStatus } from '../Controller/OrderController.js'
import { isAuthenticated } from '../middleware/Authenticated.js'

const route=express.Router()
route.post('/register',Register)
route.post('/login',Login)
route.get('/logout',Logout)
route.post('/createproduct'  ,uploads.single('image'),CreareProduct)
route.get('/allproducts',GetAllProduct)
route.delete('/delete/:id',DeleteProduct)
route.post('/ordercreated',isAuthenticated,OrderCreated)
route.post('/orders',isAuthenticated,Orders)
route.post('/orderupdate/:id',isAuthenticated, UpdateStatus)

export default route
