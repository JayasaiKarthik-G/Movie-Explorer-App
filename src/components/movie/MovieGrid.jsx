import {
  Box,
  Container,
  Fade,
} from "@mui/material";

import { useSelector } from "react-redux";

import MovieCard from "./MovieCard";
import EmptyState from "../common/EmptyState";

function MovieGrid() {
  const { filteredMovies } = useSelector(
    (state) => state.movies
  );

  return (
    <Container
      maxWidth="xl"
      sx={{
        py: {
          xs: 2,
          sm: 3,
          md: 4,
        },
      }}
    >
      {filteredMovies.length === 0 ? (
        <EmptyState />
      ) : (
        <Fade in timeout={400}>
          <Box
            sx={{
              display: "grid",

              gridTemplateColumns: {
                xs: "repeat(3,1fr)",
                sm: "repeat(4,1fr)",
                md: "repeat(6,1fr)",
                lg: "repeat(6,1fr)",
              },
              gap: 2,  
              alignItems: "stretch",
            }}
          >
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
              />
            ))}
          </Box>
        </Fade>
      )}
    </Container>
  );
}

export default MovieGrid;