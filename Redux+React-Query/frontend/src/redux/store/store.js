import { configureStore } from "@reduxjs/toolkit";

import authReaducer from "../slices/authSlice";

const store = configureStore({
  reducer: {
    auth: authReaducer,
  },
});

export default store;
