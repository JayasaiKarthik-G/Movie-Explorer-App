import {
  Box,
  Button,
  Container,
  Typography,
} from "@mui/material";

import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";

import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          minHeight: "80vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          px: 2,
          mt: 4
        }}
      >
        <ErrorOutlineRoundedIcon
          color="primary"
          sx={{
            fontSize: {
              xs: 80,
              sm: 100,
              md: 120,
            },
            mb: 2,
          }}
        />

        <Typography
          sx={{
            fontSize: {
              xs: "4rem",
              sm: "5rem",
              md: "6rem",
            },
            fontWeight: 700,
            color: "primary.main",
            lineHeight: 1,
          }}
        >
          404
        </Typography>

        <Typography
          variant="h4"
          sx={{
            mt: 2,
            fontWeight: 700,
            fontSize: {
              xs: "1.5rem",
              md: "2rem",
            },
          }}
        >
          Page Not Found
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            mt: 2,
            maxWidth: 500,
            lineHeight: 1.8,
            fontSize: {
              xs: "0.95rem",
              md: "1rem",
            },
          }}
        >
          Sorry, the page you are looking for doesn't exist or has been moved.
          Please check the URL or return to the home page.
        </Typography>

        <Button
          variant="contained"
          color="primary"
          size="large"
          startIcon={<HomeRoundedIcon />}
          onClick={() => navigate("/home")}
          sx={{
            mt: 4,
            px: 4,
            height: 48,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: "none",

            "&:hover": {
              transform: "translateY(-2px)",
            },
          }}
        >
          Back to Home
        </Button>
      </Box>
    </Container>
  );
}

export default NotFound;