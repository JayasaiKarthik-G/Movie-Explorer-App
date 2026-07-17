import { Container, Typography } from "@mui/material";

import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import DownloadCard from "../components/download/DownloadCard";

function Download() {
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
      sx={{ py: 5 }}
    >
      <Typography variant="h5" align="center">
        Movie Not Found
      </Typography>
    </Container>
  );
}

  return (
    <Container
      maxWidth="lg"
      sx={{
        minHeight: "80vh",
        py: 5
      }}
    >
      <DownloadCard movie={movie} />
    </Container>
  );
}

export default Download;