import { createSlice } from "@reduxjs/toolkit";

const loadFavorites = () => {
  try {
    const favorites = localStorage.getItem("favorites");

    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    return [];
  }
};

const saveFavorites = (favorites) => {
  try {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  } catch (error) {
    console.error(error);
  }
};

const initialState = {
  favorites: loadFavorites()
};

const favoritesSlice = createSlice({
  name: "favorites",

  initialState,

  reducers: {

    addFavorite: (state, action) => {
      const exists = state.favorites.find(
        (movie) => movie.id === action.payload.id
      );

      if (!exists) {
        state.favorites.push(action.payload);
        saveFavorites(state.favorites);
      }
    },

    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(
        (movie) => movie.id !== action.payload
      );
      saveFavorites(state.favorites);
    },

    clearFavorites: (state) => {
      state.favorites = [];
      saveFavorites([]);
    }
  }
});

export const {
  addFavorite,
  removeFavorite,
  clearFavorites
} = favoritesSlice.actions;

export default favoritesSlice.reducer;