import {
  Box,
  Divider,
  Typography,
} from "@mui/material";

function Synopsis({ movie }) {
  return (
    <Box
      sx={{
        mt: {
          xs: 4,
          md: 8,
        },
        pt: 2,
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Typography
        sx={{
          color: "primary.main",
          fontWeight: 700,
          fontSize: {
            xs: "1.2rem",
            md: "1.6rem",
          },
        }}
      >
        Synopsis
      </Typography>

      <Divider
        sx={{
          mb: 2,
          borderColor: "primary.main",
          opacity: 0.3,
        }}
      />

      <Typography
        sx={{
          color: "text.secondary",
          fontSize: {
            xs: "0.9rem",
            md: "1rem",
          },
          lineHeight: 2,
          textAlign: "justify",
          whiteSpace: "pre-line",
        }}
      >
        {movie.synopsis}
      </Typography>
    </Box>
  );
}

export default Synopsis;