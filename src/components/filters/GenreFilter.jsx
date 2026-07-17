import { Box, Chip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setGenre } from "../../features/movies/moviesSlice";

const genres = [
  "All",
  "Action",
  "Drama",
  "Romance",
  "Crime Thriller",
  "Sci-Fi",
];

function GenreFilter() {
  const dispatch = useDispatch();

  const selectedGenre = useSelector(
    (state) => state.movies.selectedGenre
  );

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: 1.2,
        mb: 4,
        width: "100%",
      }}
    >
      {genres.map((genre) => (
        <Chip
          key={genre}
          label={genre}
          clickable
          color={
            selectedGenre === genre
              ? "primary"
              : "default"
          }
          sx={{
            fontSize: {
              xs: "0.5rem",
              sm: "0.8rem",
              md: "1rem"
            }
          }}
          onClick={() => dispatch(setGenre(genre))}
        />
      ))}
    </Box>
  );
}

export default GenreFilter;