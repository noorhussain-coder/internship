import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import {Provider} from 'react-redux'
import Store from './redux/Store.js'
import { ContextProvider } from './Context/Context.jsx'

createRoot(document.getElementById('root')).render(

  <StrictMode>
   <ContextProvider>
    <Provider store={Store}>
      <BrowserRouter>
    <App />
    </BrowserRouter>
    </Provider>
    </ContextProvider>
  </StrictMode>,
)
