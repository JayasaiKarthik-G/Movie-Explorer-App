import {
  Box,
  Container,
  Typography
} from "@mui/material";

import GenreFilter from "../components/filters/GenreFilter";
import MovieGrid from "../components/movie/MovieGrid";

function Home() {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: "center",
          mb: 5,
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: 500,
            fontSize: {
              xs: "1.5rem",
              sm: "2rem",
              md: "2.5rem",
            },
          }}
        >
          Where Quality & Clarity Matters
        </Typography>

        <Typography
          sx={{
            mt: 2,
            color: "text.secondary",
            fontSize: {
              xs: "0.9rem",
              sm: "1rem",
              md: "1.1rem",
            },
          }}
        >
          Watch / Download telugu movies in an excellent quality at the smallest file size,
          <br />
          Exclusively designed and developed for the smart phones, tablets and PC's.
        </Typography>
      </Box>

      {/* Genre Filter */}
      <GenreFilter />

      {/* Movie Grid */}
      <MovieGrid />
    </Container>
  );
}

export default Home;