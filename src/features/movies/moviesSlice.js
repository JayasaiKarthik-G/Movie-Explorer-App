import { createSlice } from "@reduxjs/toolkit";
import movies from "./moviesData";

const initialState = {
  movies,
  filteredMovies: movies,
  search: "",
  selectedGenre: "All"
};

const filterMovies = (state) => {
  state.filteredMovies = state.movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(state.search.toLowerCase());

    const matchesGenre =
      state.selectedGenre === "All" ||
      movie.genre
        .toLowerCase()
        .includes(state.selectedGenre.toLowerCase());

    return matchesSearch && matchesGenre;
  });
};

const moviesSlice = createSlice({
  name: "movies",

  initialState,

  reducers: {
    searchMovie: (state, action) => {
      state.search = action.payload;
      filterMovies(state);
    },

    setGenre: (state, action) => {
      state.selectedGenre = action.payload;
      filterMovies(state);
    }
  }
});

export const {
  searchMovie,
  setGenre
} = moviesSlice.actions;

export default moviesSlice.reducer;