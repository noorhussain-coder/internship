import { useEffect, useMemo, useState } from 'react'
import { io } from 'socket.io-client'
import { v4 } from 'uuid'
import { ContextData } from './context'
// import { Link } from 'react-router-dom'

function Chat() {
  const socket = useMemo(() => io("http://localhost:4000"), [])
  const [userInput, setUserInput] = useState('')
    const [users, setUsers] = useState([])
  const [input, setInput] = useState("")
  const [room, setRoom] = useState(null) // store selected user object
 const [chat, setChat] = useState({})
  const {userLogin} = ContextData()

  const [user, setUser] = useState({
    username: '',
    userId: '',
    roomId: '',
    socketId: ''
  })
   console.log(userLogin)
  // useEffect(() => {
  //   if (userLogin.username) {
  //     setUserInput(userLogin.username)
  //     const joinRoom = () => {
  //   const newUser = {
  //     username: userInput,
  //     userId: v4(),
  //     roomId: "",
  //     socketId: socket.id
  //   }
  //   setUser(newUser)
  //   socket.emit("user_conntect_room", newUser)
  // }
  //     joinRoom()
  //   }
  // }, [userLogin])
  useEffect(() => {
  if (userLogin.username) {
    setUserInput(userLogin.username);

    const newUser = {
      username: userLogin.username,
      userId: userLogin._id,  // ✅ stable ID
      roomId: "",
      socketId: socket.id
    };

    setUser(newUser);
    socket.emit("user_conntect_room", newUser);
    socket.emit("get_users"); // ✅ fetch list immediately
  }
}, [userLogin, socket]);
console.log(user, "user chat at")
console.log(users, "user chat of")



  useEffect(() => {
     socket.on("receive-message", (data) => {
    const otherUserId =
      data.sender.userId === user.userId
        ? data.reciever
        : data.sender.userId;

    setChat((prevChat) => ({
      ...prevChat,
      [otherUserId]: [...(prevChat[otherUserId] || []), data]
    }));
  });
    socket.on("user_conntect", (data) => {
      console.log("user connected", data)
      setUsers(data)
    })
  }, [socket])

  const handleContect = () => {
    socket.emit("user_conntect_room", user)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!room) return alert("Select a user to chat with")
   
       const messageData = {
    message: input,
    sender: user,
    reciever: room.userId
  };

  socket.emit("send-message", messageData);

  setChat((prevChat) => ({
    ...prevChat,
    [room.userId]: [...(prevChat[room.userId] || []), messageData]
  }));

    setInput("")
  }
  
    return (
      <div className='flex flex-col justify-center h-[100vh]'>
        <button onClick={handleContect}>Reconnect</button>

        <div>
          <h1>Chat App</h1>
          <h1>{user.username}</h1>
        </div>

        <div className='flex gap-5 mt-4'>
          <div className='bg-blue-500 shadow-md rounded-xl w-70'>
            <h2 className='text-center text-white'>Online Users</h2>
            <ul className='list-none p-2 space-y-1 mt-10 gap-1'>
              {users.filter((u)=>u.userId!==user.userId).map((u, index) => (
                <li
                  key={index}
                  onClick={() => setRoom(u)}
                  className='text-white hover:cursor-pointer text-xl'
                >
                  {u.username}
                </li>
              ))}
            </ul>
          </div>

          <div className='flex flex-col gap-2 w-full'>
            <div className='bg-gray-200 shadow-md rounded-xl p-2 h-[350px] overflow-y-scroll'>
              <div className='text-xl text-center p-2 border-b-2'>
                Chat with: {room?.username || "No one selected"}
              </div>
            {(chat[room?.userId] || []).map((c, index) =>   
            
{           
    return (
<div  key={index} className={`flex items-center gap-2 ${c.sender.userId === user.userId ? 'justify-end' : 'justify-start'}`}>
     <div
   
    className={`max-w-xs p-2 rounded-lg shadow-md  ${
      c.sender.userId === user.userId ? 'bg-green-300 justify-end' : 'bg-blue-300 justify-start'
    }`}
  >
    <strong>{c.sender.username}:</strong> {c.message}
  </div>
</div>

)})}
            </div>

            <div className='flex gap-2'>
              <form onSubmit={handleSubmit} className='w-full flex gap-2'>
                <input
                  type="text"
                  className='border-2 border-black rounded-md p-2 w-full'
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='Type your message here...'
                />
                <button className='bg-green-600 text-xl rounded-xl shadow-md p-2 cursor-pointer' type='submit'>
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    )
  // }
}

export default Chat
