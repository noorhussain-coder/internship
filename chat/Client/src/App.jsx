import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Login from './component/Login'
import Chat from './component/Chat'
import Register from './component/Register'

const App = () => {
  return (
    <div>
<Routes>
  <Route path='/register' element={<Register/>} />
  <Route path='/chat' element={<Chat/>} />
  <Route path='/' element={<Login/>} />
      </Routes>
    </div>
  )
}

export default App