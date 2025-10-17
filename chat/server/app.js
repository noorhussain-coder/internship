import express from 'express'
import { Server } from 'socket.io'
import { createServer } from 'http'
import cors from 'cors'
import { Database } from './Config/Database.js'
import { Register, Login } from './Controller/UserController.js'

const app = express()
const server = createServer(app)

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["POST", "GET"],
    credentials: true
  }
})
Database()
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["POST", "GET"],
  credentials: true
}))

let users = []

io.on("connection", (socket) => {
  console.log("User connected:", socket.id)

  socket.on("user_conntect_room", (user) => {
    console.log("User connect data:", user)
    user.socketId = socket.id

    if (!user || !user.username || !user.userId) {
      return console.log("Invalid user data")
    }

    socket.join(user.userId)

    const existing = users.find(u => u.userId === user.userId)
    if (!existing) {
      users.push(user)
    }

    io.emit("user_conntect", users) // Broadcast updated users list
  })

  socket.on("send-message", (data) => {
    console.log("Message sent:", data)

    // Send message to receiver and sender
    io.to(data.reciever).emit("receive-message", data)
    io.to(data.sender.userId).emit("receive-message", data)
  })

  socket.on("disconnect", () => {
    users = users.filter(u => u.socketId !== socket.id)
    io.emit("user_conntect", users)
    console.log("User disconnected. Updated users list:", users)
  })
})
app.use(express.json())
app.use(express.urlencoded({ extended: true })) 
app.post('/register', Register)
app.post('/login',Login )
server.listen(4000, () => {
  console.log('Server running on port 4000')
})
