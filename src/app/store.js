import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cartSlice";
import authReducer from "../features/authSlice";
import wishlistReducer from "../features/wishlistSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    wishlist: wishlistReducer
  },
});