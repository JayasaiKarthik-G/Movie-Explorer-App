import {
  OutlinedInput,
  InputAdornment
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import { useDispatch } from "react-redux";
import { searchMovie } from "../../features/movies/moviesSlice";

function SearchBar({ closeDrawer }) {

  const dispatch = useDispatch();

  function handleChange(event) {
    dispatch(searchMovie(event.target.value));
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {

      event.preventDefault();

      if (closeDrawer) {
        closeDrawer();
      }
    }
  }

  return (
    <OutlinedInput
      fullWidth
      size="small"
      placeholder="Search Movie..."
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      startAdornment={
        <InputAdornment position="start">
          <SearchRoundedIcon />
        </InputAdornment>
      }
      sx={{
        bgcolor: "#1E232B",
        borderRadius: 5
      }}
    />
  );
}

export default SearchBar;