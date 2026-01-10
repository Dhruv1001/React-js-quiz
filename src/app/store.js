import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Features/auth";
import productReducer from "../Features/productSlice"
import cartReducer from "../Features/cartSlice"

export const store = configureStore({
    reducer:{
        auth : authReducer,
        products : productReducer,
        cart : cartReducer,
    },
})

export default store