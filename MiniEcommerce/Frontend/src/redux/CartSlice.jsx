import {createSlice} from '@reduxjs/toolkit'
const  CartSlice=createSlice({
    name:"cart",
    initialState:{
cart:[]
    },
    reducers:{
        addToCart:(state,action)=>{
            const existing=state.cart.find((item)=>item.id===action.payload.id)
            if(existing){
                state.cart=state.cart.map((item)=>item.id===action.payload.id?{...item,qty:item.qty+1}:item)
            }else{
    state.cart.push(action.payload)
            }
            
    
        },
        incrementqty:(state,action)=>{
            state.cart=state.cart.map((item)=> item.id ===action.payload.id?{...item,qty:item.qty+1}:item)
        },
        decrementeqty:(state,action)=>{
            state.cart=state.cart.map((item)=> item.id ===action.payload.id?{...item,qty:item.qty-1}:item)
        },
        removeItemcart:(state,action)=>{
            state.cart=state.cart.filter((item)=>item.id !=action.payload.id)
        },
        clearCart:(state)=>{
            state.cart=[]
        }
    }
  })

  export const {addToCart,removeItemcart, incrementqty,decrementeqty,clearCart}=CartSlice.actions
  export default  CartSlice.reducer