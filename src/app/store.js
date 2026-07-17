import { configureStore } from "@reduxjs/toolkit";

import moviesReducer from "../features/movies/moviesSlice";
import favoritesReducer from "../features/movies/favoritesSlice";
import snackbarReducer from "../features/snackbar/snackbarSlice";
import themeReducer from "../features/theme/themeSlice";

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    favorites: favoritesReducer,
    snackbar: snackbarReducer,
    theme: themeReducer
  }
});