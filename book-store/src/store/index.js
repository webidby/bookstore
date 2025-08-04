import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
// Добавь другие слайсы при необходимости

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});