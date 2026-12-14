import { createSlice } from "@reduxjs/toolkit";
import React from "react";

const bookSlice = createSlice({
  name: "books",
  initialState: {
    books: [],
  },
  reducers: {
    setBooks: (state, action) => {
      state.books = action.payload;
    },
  },
});
export const { setBooks } = bookSlice.actions;
export default bookSlice.reducer;
