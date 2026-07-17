import {
  Box,
  Typography
} from "@mui/material";

import MovieRoundedIcon from "@mui/icons-material/MovieRounded";

function EmptyState() {
  return (
    <Box
      sx={{
        py: 6,
        textAlign: "center"
      }}
    >
      <MovieRoundedIcon
        sx={{
          fontSize: 80,
          color: "grey.600"
        }}
      />

      <Typography
        variant="h5"
        sx={{mb: 2}}
      >
        No Movies Found
      </Typography>

      <Typography color="grey.500">
        Try another search.
      </Typography>
    </Box>
  );
}

export default EmptyState;