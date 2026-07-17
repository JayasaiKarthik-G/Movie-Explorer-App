import {
  IconButton
} from "@mui/material";

import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";

import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  addFavorite,
  removeFavorite
} from "../../features/movies/favoritesSlice";

import {
  showSnackbar
} from "../../features/snackbar/snackbarSlice";

function FavoriteButton({ movie }) {

  const dispatch = useDispatch();


  const favorites = useSelector(
    (state) => state.favorites.favorites
  );


  const isFavorite = favorites.some(
    (item) => item.id === movie.id
  );


  const handleFavorite = (e) => {

    // stop card navigation
    e.stopPropagation();


    if (isFavorite) {

      dispatch(
        removeFavorite(movie.id)
      );


      dispatch(
        showSnackbar({
          message: "Removed from Favorites",
          severity: "info"
        })
      );


    } else {

      dispatch(
        addFavorite(movie)
      );


      dispatch(
        showSnackbar({
          message: "Added to Favorites ❤️",
          severity: "success"
        })
      );

    }

  };


  return (

    <IconButton
      onClick={handleFavorite}
      sx={{
        bgcolor: "rgba(0,0,0,.6)",

        "&:hover": {
          bgcolor: "rgba(0,0,0,.8)"
        }
      }}
    >

      <FavoriteRoundedIcon
        sx={{
          color: isFavorite
            ? "#ff1744"
            : "#fff"
        }}
      />

    </IconButton>

  );

}


export default FavoriteButton;