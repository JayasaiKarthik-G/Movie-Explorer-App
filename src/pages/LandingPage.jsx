import {
  Box,
  Button,
  Paper,
  Typography,
  Container
} from "@mui/material";

import MovieRoundedIcon from "@mui/icons-material/MovieRounded";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <Container
      maxWidth="md"
      sx={{
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 4
      }}
    >
      <Paper
        elevation={8}
        sx={{
          width: "100%",
          maxWidth: 620,
          textAlign: "center",
          p: {
            xs: 3,
            md: 5
          },
          borderRadius: 4
        }}
      >
        <MovieRoundedIcon
          color="primary"
          sx={{
            fontSize: {
              xs: 60,
              md: 70
            },
            mb: 1
          }}
        />

        <Typography
          variant="h3"
          fontWeight={700}
          color="primary"
        >
          Movie Explorer
        </Typography>

        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            mt: 1
          }}
        >
          Discover • Search • Save Favorites
        </Typography>

        <Typography
          sx={{
            mt: 3,
            mb: 4,
            color: "text.secondary",
            lineHeight: 1.8,
            maxWidth: 500,
            mx: "auto"
          }}
        >
          Explore thousands of movies, search instantly,
          view details, watch trailers, and build your own
          favorites collection—all in one place.
        </Typography>

        <Button
          variant="contained"
          size="large"
          onClick={() => navigate("/home")}
          sx={{
            px: 5,
            py: 1.2,
            borderRadius: 3
          }}
        >
          Explore Movies
        </Button>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 4
          }}
        >
          Built with React, Material UI & Redux Toolkit.
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            mt: 2,
            display: "block"
          }}
        >
          © 2026 Movie Explorer
        </Typography>
      </Paper>
    </Container>
  );
}

export default LandingPage;