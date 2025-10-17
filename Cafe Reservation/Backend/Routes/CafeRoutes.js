import express from "express";
import { AdminRoute, AllReservation,
     AllTables, DeleteReservation, DeleteTable,
      Login,
      reservationRoute, TableRoute,
 UpdateReservation } from "../Controllers/CafaController.js";
const route=express.Router()

route.post('/Register',AdminRoute)
route.post('/login',Login)
route.post('/createTable',TableRoute)
route.get('/Tables',AllTables)
route.delete('/deleteTable/:id',DeleteTable)
// reser
route.post('/createReservation',reservationRoute)
route.get('/Reservations',AllReservation)
route.put('/updateReservation',UpdateReservation)
route.delete('/DeleteReservation/:id',DeleteReservation)



export default route;