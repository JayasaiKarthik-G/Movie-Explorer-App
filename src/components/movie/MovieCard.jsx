import {
  Box,
  Typography,
  Stack,
  Chip,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import FavoriteButton from "./FavoriteButton";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <Box
      onClick={() => navigate(`/movie/${movie.id}`)}
      sx={{
        width: "100%",
        height: "100%",

        display: "flex",
        flexDirection: "column",

        cursor: "pointer",

        "&:hover .movie-image": {
          transform: "scale(1.05)",
        },

        "&:hover .movie-title": {
          color: "primary.main",
        },
      }}
    >
      {/* Poster */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 1,
        }}
      >
        <Box
          component="img"
          src={movie.image}
          alt={movie.title}
          className="movie-image"
          sx={{
            width: "100%",
            aspectRatio: "2 / 3",
            objectFit: "cover",
            display: "block",
            transition: ".35s",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <FavoriteButton movie={movie} />
        </Box>
      </Box>

      {/* Info */}
      <Box
        sx={{
          mt: 1,
        }}
      >
        <Typography
          className="movie-title"
          sx={{
            fontWeight: 700,
            fontSize: {
              xs: "0.72rem",
              sm: "0.82rem",
              md: "0.95rem",
            },
            lineHeight: 1.3,

            // Reserve space for exactly 2 lines
            maxHeight: "2.6em",

            overflow: "hidden",
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
            transition: "color .3s",
          }}
        >
          {movie.title}
        </Typography>

        <Stack
          direction="row"
          spacing={0.5}
          sx={{
            mt: 1, // Always same gap
          }}
        >
          <Chip
            label={movie.year}
            size="small"
            color="primary"
            sx={{ 
              height: 22,
              fontSize: {
                xs: "0.72rem",
                sm: "0.82rem",
                md: "0.95rem",
              },
            }}
          />

          <Chip
            label={movie.genre}
            size="small"
            variant="outlined"
            sx={{
              maxWidth: {
                xs: 55,
                sm: 75,
                md: 95,
              },
              height: 22,
              fontSize: {
                xs: "0.72rem",
                sm: "0.82rem",
                md: "0.95rem",
              },

              "& .MuiChip-label": {
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              },
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
}

export default MovieCard;