import {
  Box,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";

function ServerButtons() {
  const servers = [
    "Server 1",
    "Server 2",
    "Server 3",
  ];

  return (
    <Box
      sx={{
        display: "grid",

        gridTemplateColumns: "repeat(3, max-content)",
        gap: 1,
        justifyContent: {
          xs: "stretch",
          md: "flex-start",
        },
      }}
    >
      {servers.map((server) => (
        <Button
          key={server}
          component={Link}
          to="/not-found"
          variant="outlined"
          color="primary"
          size="large"
          sx={{
            height: {xs: 38, md: 42},
            borderWidth: 2,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: "none",
            transition: ".3s",

            "&:hover": {
              borderWidth: 2,
              bgcolor: "primary.main",
              color: "#fff",
              transform: "translateY(-2px)",
            },
          }}
        >
          {server}
        </Button>
      ))}
    </Box>
  );
}

export default ServerButtons;