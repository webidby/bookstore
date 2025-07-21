import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("cart")) || [];

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const exists = state.find((b) => b.isbn13 === action.payload.isbn13);
      if (!exists) {
        const newState = [...state, action.payload];
        localStorage.setItem("cart", JSON.stringify(newState));
        return newState;
      }
      return state;
    },
    removeFromCart(state, action) {
      const newState = state.filter((b) => b.isbn13 !== action.payload);
      localStorage.setItem("cart", JSON.stringify(newState));
      return newState;
    },
    clearCart() {
      localStorage.removeItem("cart");
      return [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;