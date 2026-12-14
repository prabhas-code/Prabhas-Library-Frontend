import { configureStore } from "@reduxjs/toolkit";

import authSlice from "./slices/authSlice";
import bookSlice from "./slices/bookSlice";
const store = configureStore({
  reducer: {
    auth: authSlice,
    books: bookSlice,
  },
});

export default store;
