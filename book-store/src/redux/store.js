import { configureStore } from "@reduxjs/toolkit";
import bookmarkReducer from "./bookmarkSlice";
import cartReducer from "./cartSlice";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: {
    bookmarks: bookmarkReducer,
    cart: cartReducer,
    auth: authReducer,
  },
});