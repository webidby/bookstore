import { configureStore } from "@reduxjs/toolkit";
import bookmarksReducer from "./bookmarksSlice";
import cartReducer from "./cartSlice";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: {
    bookmarks: bookmarksReducer,
    cart: cartReducer,
    auth: authReducer,
  },
});
