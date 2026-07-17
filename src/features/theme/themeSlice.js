import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "themeColor";

const initialState = {
  color:
    localStorage.getItem(STORAGE_KEY) ||
    "green",
};

const themeSlice = createSlice({
  name: "theme",

  initialState,

  reducers: {
    changeTheme: (state, action) => {
      state.color = action.payload;

      localStorage.setItem(
        STORAGE_KEY,
        action.payload
      );
    },
  },
});

export const {
  changeTheme,
} = themeSlice.actions;

export default themeSlice.reducer;