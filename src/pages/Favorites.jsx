import {
  Box,
  Container,
  Typography,
} from "@mui/material";

import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";

import { useSelector } from "react-redux";

import MovieCard from "../components/movie/MovieCard";

function Favorites() {
  const favorites = useSelector(
    (state) => state.favorites.favorites
  );

  return (
    <Container
      maxWidth="xl"
      sx={{
        py: {
          xs: 3,
          sm: 4,
          md: 5,
        },
        minHeight: "80vh",
      }}
    >
      <Typography
        variant="h4"
        fontWeight={700}
        sx={{
          textAlign: "center",
          mb: 3
        }}
      >
        Favorite Movies
      </Typography>

      {favorites.length === 0 ? (
        <Box
          sx={{
            minHeight: "55vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <FavoriteRoundedIcon
            color="primary"
            sx={{
              fontSize: {
                xs: 70,
                md: 90,
              },
              mb: 2,
            }}
          />

          <Typography
            variant="h5"
            fontWeight={700}
            gutterBottom
          >
            No Favorite Movies
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              maxWidth: 420,
            }}
          >
            You haven't added any movies to your favorites yet.
            Browse the collection and tap the favorite icon to
            save movies here.
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: {
              xs: "repeat(3, 1fr)", // Mobile
              sm: "repeat(4, 1fr)", // Tablet
              md: "repeat(6, 1fr)", // Laptop
              lg: "repeat(6, 1fr)", // Desktop
            },
          }}
        >
          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </Box>
      )}
    </Container>
  );
}

export default Favorites;