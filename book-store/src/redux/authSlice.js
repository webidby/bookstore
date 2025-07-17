import { createSlice } from "@reduxjs/toolkit";

const user = JSON.parse(localStorage.getItem("user"));

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAuth: !!user,
    user: user || null,
  },
  reducers: {
    login(state, action) {
      const newUser = { username: action.payload };
      localStorage.setItem("user", JSON.stringify(newUser));
      state.isAuth = true;
      state.user = newUser;
    },
    logout(state) {
      localStorage.removeItem("user");
      state.isAuth = false;
      state.user = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;