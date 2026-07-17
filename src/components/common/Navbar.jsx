import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Stack,
  Button,
  Badge,
} from "@mui/material";

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import BugReportRoundedIcon from "@mui/icons-material/BugReportRounded";
import MailRoundedIcon from "@mui/icons-material/MailRounded";
import MovieRoundedIcon from "@mui/icons-material/MovieRounded";

import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import SearchBar from "./SearchBar";
import MobileDrawer from "./MobileDrawer";
import ThemeSwitcher from "./ThemeSwitcher";

function Navbar() {
  const totalFavorites = useSelector(
    (state) => state.favorites.favorites.length
  );

  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <MovieRoundedIcon
            color="primary"
            sx={{ fontSize: 30 }}
          />

          <Typography
            component={Link}
            to="/"
            variant="h5"
            sx={{
              textDecoration: "none",
              color: "primary.main",
              fontWeight: 700,
              fontSize: {
                md: "1.5rem",
                xs: "1.2rem"
              }
            }}
          >
            Movie Explorer
          </Typography>

           {/* Theme */}
          <ThemeSwitcher />
        </Box>

        {/* Desktop */}
        <Stack
          direction="row"
          alignItems="center"
          spacing={0}
          sx={{
            display: {
              xs: "none",
              md: "flex",
            },
          }}
        >
          <Button
            component={Link}
            to="/home"
            color="inherit"
            startIcon={<HomeRoundedIcon />}
          >
            Home
          </Button>

          <Button
            component={Link}
            to="/about"
            color="inherit"
            startIcon={<GroupsRoundedIcon />}
          >
            About
          </Button>

          <Button
            component={Link}
            to="/bug-report"
            color="inherit"
            startIcon={<BugReportRoundedIcon />}
          >
            Bug Report
          </Button>

          <Button
            component={Link}
            to="/contact"
            color="inherit"
            startIcon={<MailRoundedIcon />}
          >
            Contact
          </Button>

          <Button
            component={Link}
            to="/favorites"
            color="inherit"
            startIcon={
              <Badge
                badgeContent={totalFavorites}
                color="error"
                max={99}
              >
                <FavoriteRoundedIcon />
              </Badge>
            }
          >
            Favorites
          </Button>

          {/* No Gap */}
          <Box
            sx={{
              width: 300,
              ml: 1
            }}
          >
            <SearchBar />
          </Box>
        </Stack>

        {/* Mobile */}
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{
            display: {
              xs: "flex",
              md: "none",
            },
            alignItems: "center",
            gap: 1,
          }}
        >
          <MobileDrawer />
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;