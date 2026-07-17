import {
  OutlinedInput,
  InputAdornment
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import { useDispatch } from "react-redux";
import { searchMovie } from "../../features/movies/moviesSlice";

function SearchBar() {

  const dispatch = useDispatch();

  return (
    <OutlinedInput
      fullWidth
      size="small"
      placeholder="Search Movie..."
      onChange={(e) => dispatch(searchMovie(e.target.value))}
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