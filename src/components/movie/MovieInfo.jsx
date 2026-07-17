import {
  Box,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import MovieRoundedIcon from "@mui/icons-material/MovieRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import LocalMoviesRoundedIcon from "@mui/icons-material/LocalMoviesRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";

function MovieInfo({ movie }) {
  return (
    <Box>
      {/* Movie Title */}
      <Typography
        sx={{
          fontWeight: 700,
          color: "text.primary",
          lineHeight: 1.2,

          fontSize: {
            xs: "1.5rem",
            sm: "2rem",
            md: "2.5rem",
          },
        }}
      >
        {movie.title}
      </Typography>

      {/* Year & Genre */}
      <Stack
        direction="row"
        spacing={1}
        flexWrap="wrap"
        useFlexGap
        sx={{
          mt: {xs: 2, md: 3},
        }}
      >
        <Chip
          icon={<CalendarMonthRoundedIcon />}
          label={movie.year}
          color="primary"
          sx={{
            fontWeight: 600,
            fontSize: {
              xs: "0.8rem",
              sm: "0.9rem",
              md: "1rem"
            },
            "& .MuiChip-icon": {
              fontSize: {
                xs: "1rem",
                sm: "1.1rem",
                md: "1.2rem",
              },
            },
          }}
        />

        <Chip
          icon={<LocalMoviesRoundedIcon />}
          label={movie.genre}
          variant="outlined"
          sx={{
            fontWeight: 600,
            fontSize: {
              xs: "0.8rem",
              sm: "0.9rem",
              md: "1rem"
            },
            "& .MuiChip-icon": {
              fontSize: {
                xs: "1rem",
                sm: "1.1rem",
                md: "1.2rem",
              },
            },
          }}
        />
      </Stack>

      {/* Cast */}
      <Box
        sx={{
          mt: {xs: 3, md: 4},
          display: "flex",
          direction: {
            xs: "column",
            md: "row"
          }
        }}
      >
        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mr: 2,
            color: "primary.main",
            fontWeight: 700,
            mb: 1,
            fontSize: {
              xs: "1rem",
              md: "1.1rem",
            },
          }}
        >
          <PersonRoundedIcon />
          Cast
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            lineHeight: 1.8,
            fontSize: {
              xs: "0.9rem",
              md: "1rem",
            },
          }}
        >
          {movie.cast.join(", ")}
        </Typography>
      </Box>

      {/* Director */}
      <Box
        sx={{
          mt: 1,
          display: "flex",
          direction: {
            xs: "column",
            md: "row"
          }
        }}
      >
        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mr: 2,
            color: "primary.main",
            fontWeight: 700,
            mb: 1,
            fontSize: {
              xs: "1rem",
              md: "1.1rem",
            },
          }}
        >
          <MovieRoundedIcon />
          Movie Director
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            lineHeight: 1.8,
            fontSize: {
              xs: "0.9rem",
              md: "1rem",
            },
          }}
        >
          {movie.director}
        </Typography>
      </Box>

      {/* Music Composer */}
      <Box
        sx={{
          mt: 1,
          display: "flex",
          Direction: {
            xs: "column",
            md: "row",
          },
        }}
      >
        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mr: 2,
            color: "primary.main",
            fontWeight: 700,
            mb: 1,
            fontSize: {
              xs: "1rem",
              md: "1.1rem",
            },
          }}
        >
          <MusicNoteRoundedIcon />
          Music Composer
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            lineHeight: 1.8,
            fontSize: {
              xs: "0.9rem",
              md: "1rem",
            },
          }}
        >
          {movie.music}
        </Typography>
      </Box>
    </Box>
  );
}

export default MovieInfo;