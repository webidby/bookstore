import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import bookmarksReducer from "./bookmarksSlice";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    bookmarks: bookmarksReducer,
    cart: cartReducer,
  },
});
