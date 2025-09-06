import { createSlice } from "@reduxjs/toolkit";

const initialState = {

}

const cartSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggletheme
  }
});

export const {} = cartSlice.actions

export default cartSlice.reducer