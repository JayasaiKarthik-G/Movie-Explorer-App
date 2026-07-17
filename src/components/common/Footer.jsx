import {
  Box,
  Container,
  Typography,
  Stack
} from "@mui/material";

function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "#2C2E30",
        mt: 8,
        py: 2 
      }}
    >
      <Container maxWidth="lg">

        <Stack
          direction={{
            xs: "column",
            sm: "row",
            md: "row"
          }}
          justifyContent="space-between"
          spacing={2}
        >
          <Typography color="grey.400"
            sx={{
              fontSize: {
                xs: "0.9rem",
                sm: "0.95rem",
                md: "1rem"
              }
            }}
          >
            Contact | DMCA | Terms
          </Typography>

          <Typography color="grey.400"
            sx={{
              fontSize: {
                xs: "0.9rem",
                sm: "0.95rem",
                md: "1rem"
              }
            }}
          >
            © 2026 Movie Explorer
          </Typography>

        </Stack>

      </Container>
    </Box>
  );
}

export default Footer;