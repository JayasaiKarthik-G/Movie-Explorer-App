import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Stack,
  Typography
} from "@mui/material";
import Grid from "@mui/material/Grid";

import MovieRoundedIcon from "@mui/icons-material/MovieRounded";
import HighQualityRoundedIcon from "@mui/icons-material/HighQualityRounded";
import DevicesRoundedIcon from "@mui/icons-material/DevicesRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

function About() {
  const features = [
    {
      title: "High Quality UI",
      icon: <HighQualityRoundedIcon color="primary" />,
      description:
        "Modern Material UI interface with responsive layouts for every screen."
    },
    {
      title: "Responsive Design",
      icon: <DevicesRoundedIcon color="primary" />,
      description:
        "Optimized for mobile, tablet and desktop devices."
    },
    {
      title: "Powerful Search",
      icon: <SearchRoundedIcon color="primary" />,
      description:
        "Search and browse movies instantly with Redux Toolkit."
    }
  ];

  return (
    <Container
      maxWidth="lg"
      sx={{
        py: 6
      }}
    >
      <Stack
        spacing={3}
        sx={{alignItems: "center"}}
      >
        <Avatar
          sx={{
            bgcolor: "primary.main",
            width: 90,
            height: 90
          }}
        >
          <MovieRoundedIcon sx={{ fontSize: 45 }} />
        </Avatar>

        <Typography
          variant="h3"
          textAlign="center"
          sx={{
            fontSize:{
              xs: "1.5rem",
              sm: "2rem",
              md: "2.5rem"
            }
          }}
        >
          Movie Explorer
        </Typography>

        <Chip
          label="React + Redux Toolkit + Material UI"
          color="primary"
        />

        <Typography
          textAlign="center"
          color="text.secondary"
          maxWidth={700}
        >
          Movie Explorer is a portfolio project built to
          demonstrate modern React development using Redux
          Toolkit, React Router and Material UI. It showcases
          responsive layouts, movie browsing, favorites,
          search functionality and clean component architecture.
        </Typography>
      </Stack>

      <Grid
        container
        spacing={3}
        sx={{mt: 4}}
      >
        {features.map((feature) => (
          <Grid
            key={feature.title}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
            }}
          >
            <Card
              sx={{
                height: "100%",
                borderRadius: 1,
              }}
            >
              <CardContent sx={{height: "100%"}}>
                <Stack spacing={2}>
                  {feature.icon}

                  <Typography
                    variant="h6"
                  >
                    {feature.title}
                  </Typography>

                  <Typography
                    color="text.secondary"
                  >
                    {feature.description}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{mt: 6}}>
        <Typography
          variant="h5"
          gutterBottom
          sx={{mb: 2}}
        >
          Technologies Used
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            justifyContent: {
              xs: "center",
              sm: "flex-start",
            },
          }}
        >
          <Chip label="React" color="primary" />
          <Chip label="Redux Toolkit" color="primary" />
          <Chip label="Material UI" color="primary" />
          <Chip label="React Router" color="primary" />
          <Chip label="JavaScript" color="primary" />
          <Chip label="Vite" color="primary" />
        </Box>
      </Box>
    </Container>
  );
}

export default About;