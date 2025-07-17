import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("bookmarks")) || [];

const bookmarkSlice = createSlice({
  name: "bookmarks",
  initialState,
  reducers: {
    toggleBookmark(state, action) {
      const exists = state.find((b) => b.isbn13 === action.payload.isbn13);
      const newState = exists
        ? state.filter((b) => b.isbn13 !== action.payload.isbn13)
        : [...state, action.payload];
      localStorage.setItem("bookmarks", JSON.stringify(newState));
      return newState;
    },
  },
});

export const { toggleBookmark } = bookmarkSlice.actions;
export default bookmarkSlice.reducer;