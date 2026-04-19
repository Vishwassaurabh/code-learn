import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  //! Initial state
  name: "auth",
  initialState: {
    user: JSON.parse(localStorage.getItem('userInfo')) || null,
  },

  //! Reducers
  reducers: {
    //! login
    loginAction: (state, action) => {
      state.user = action.payload;
    },

    //! logout
    logoutAction: (state, action) => {
      //remove users from localstorage
      localStorage.removeItem("userInfo")
      state.user = null;
    },
  },
});

//! generate the actions
export const { loginAction, logoutAction } = authSlice.actions;

//! Generate reducers
const authReaducer = authSlice.reducer;
export default authReaducer;
