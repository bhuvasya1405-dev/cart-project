import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {

    addToCart: (state, action) => {
      const item = action.payload;

      const existing = state.cartItems.find(
        (i) => i.id === item.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.cartItems.push({
          ...item,
          quantity: 1,
        });
      }
    },

    increment: (state, action) => {
      const item = state.cartItems.find(
        (i) => i.id === action.payload
      );

      if (item) item.quantity += 1;
    },

    decrement: (state, action) => {
      const item = state.cartItems.find(
        (i) => i.id === action.payload
      );

      if (item) item.quantity -= 1;

      state.cartItems = state.cartItems.filter(
        (i) => i.quantity > 0
      );
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (i) => i.id !== action.payload
      );
    },
  },
});

export const {
  addToCart,
  increment,
  decrement,
  removeFromCart,
} = cartSlice.actions;

export default cartSlice.reducer;