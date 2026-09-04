import { createSlice } from '@reduxjs/toolkit'


export const ProductSlice = createSlice({
  name: 'counter',
  initialState: {
    value: [],
    Cart : localStorage.getItem("Cart") ? JSON.parse(localStorage.getItem("Cart")) : [],
    Wishlist: localStorage.getItem("Wishlist") ? JSON.parse(localStorage.getItem("Wishlist")) : [],
    subTotal : 0
  },
  reducers: {
    ProductReducer: (state,action) => {
      state.value = action.payload
    },
    CartReducer: (state,action) => {
      let exist = state.Cart.find((item)=> item.id == action.payload.id)
      if(!exist){
        state.Cart = [...state.Cart,action.payload]
        localStorage.setItem("Cart" , JSON.stringify(state.Cart))
      }
    },
    WishlistReducer: (state,action) => {
      let exists = state.Wishlist.find((item)=> item.id == action.payload.id)
      if(!exists){
        state.Wishlist = [...state.Wishlist, action.payload]
        localStorage.setItem("Wishlist" , JSON.stringify(state.Wishlist))
      }
    },
    removeReducer: (state,action) => {
      state.Cart = state.Cart.filter((item)=> item.id !== action.payload)
      localStorage.setItem("Cart" , JSON.stringify(state.Cart))
    },
    incReducer: (state,action) => {
      state.Cart = state.Cart.map((item)=>{
        
        return action.payload == item.id
          ? {...item, quan: item.quan +1}
          : item
      })
      localStorage.setItem("Cart" , JSON.stringify(state.Cart))
    },
    decReducer: (state,action) => {
      state.Cart = state.Cart.map((item)=>{
        return action.payload == item.id
          ? {...item, quan: item.quan >1 ? item.quan -1 : 1  }
          : item
      })
      localStorage.setItem("Cart" , JSON.stringify(state.Cart))
    },
    subTotalReducer: (state) => {
      state.subTotal = state.Cart.reduce((current,item)=> {
        return current + (item.price * item.quan)   
      },0)
      localStorage.setItem("subTotal" , JSON.stringify(state.subTotal))
    },
    removeWishlistReducer: (state,action) => {
      state.Wishlist = state.Wishlist.filter((item)=> item.id !== action.payload)
      localStorage.setItem("Wishlist" , JSON.stringify(state.Wishlist))
    },
  },
})

// Action creators are generated for each case reducer function
export const { ProductReducer, CartReducer, WishlistReducer, removeReducer, incReducer , decReducer , removeWishlistReducer , subTotalReducer } = ProductSlice.actions

export default ProductSlice.reducer