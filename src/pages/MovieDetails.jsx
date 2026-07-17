import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import { useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import MovieInfo from "../components/movie/MovieInfo";
import TrailerDialog from "../components/movie/TrailerDialog";
import ServerButtons from "../components/movie/ServerButtons";
import Synopsis from "../components/movie/Synopsis";

import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";

function MovieDetails() {

  const [openTrailer, setOpenTrailer] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  const movie = useSelector((state) =>
    state.movies.movies.find(
      (movie) => movie.id === Number(id)
    )
  );

  if (!movie) {
    return (
      <Container
        maxWidth="lg"
        sx={{ py: 8 }}
      >
        <Typography
          variant="h4"
          align="center"
          color="primary"
          fontWeight={700}
        >
          Movie Not Found
        </Typography>
      </Container>
    );
  }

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
      <Grid
        container
        spacing={{
          xs: 3,
          sm: 4,
          md: 5,
        }}
        alignItems="flex-start"
        sx={{px: {xs: 1, sm: 2, md: 8}}}
      >
        {/* Poster */}
        <Grid
          item
          xs={12}
          sm={5}
          md={4}
          lg={3}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: {
                xs: "center",
                md: "flex-start",
              },
            }}
          >
            <Box
              component="img"
              src={movie.image}
              alt={movie.title}
              sx={{
                width: "100%",
                maxWidth: {
                  xs: 220,
                  sm: 250,
                  md: 290,
                },
                aspectRatio: "2 / 3",
                objectFit: "cover",
                borderRadius: 2,

                display: "block",
              }}
            />
          </Box>
        </Grid>

        {/* Information */}
        <Grid
          item
          xs={12}
          sm={7}
          md={8}
          lg={9}
        >
          <MovieInfo movie={movie} />

          <Stack direction="row" spacing={2} sx={{mt: {xs: 2, md: 3}}}>
            <Button
              variant="contained"
              startIcon={<PlayArrowRoundedIcon />}
              onClick={() => setOpenTrailer(true)}
              sx={{
                height: {xs: 38, md: 42},
                minWidth: {xs: 140, md: 160},
                borderRadius: 2,
              }}
            >
              Watch Trailer
            </Button>

            <Button
              variant="contained"
              color="primary"
              startIcon={<DownloadRoundedIcon />}
              onClick={() => navigate(`/download/${movie.id}`)}
              sx={{
                height: {xs: 38, md: 42},
                minWidth: {xs: 140, md: 160},
                borderRadius: 2,
              }}
            >
              Download
            </Button>
          </Stack>

          <TrailerDialog
            movie={movie}
            open={openTrailer}
            onClose={() => setOpenTrailer(false)}
          />

          <Box
            sx={{
              mt: {xs: 2, md: 4},
            }}
          >
            <Typography
              variant="h6"
              color="primary"
              fontWeight={700}
              sx={{mb: 1}}
            >
              Available Servers
            </Typography>

            <ServerButtons />
          </Box>
        </Grid>
      </Grid>

      <Synopsis movie={movie} />
    </Container>
  );
}

export default MovieDetails;