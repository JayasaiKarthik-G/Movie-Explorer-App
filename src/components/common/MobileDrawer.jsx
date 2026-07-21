import { useState } from "react";

import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Divider,
  Box,
  Typography,
  Badge,
} from "@mui/material";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import MailRoundedIcon from "@mui/icons-material/MailRounded";
import BugReportRoundedIcon from "@mui/icons-material/BugReportRounded";
import MovieRoundedIcon from "@mui/icons-material/MovieRounded";

import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import SearchBar from "./SearchBar";

function MobileDrawer() {
  const [open, setOpen] = useState(false);

  const location = useLocation();

  const favoriteCount = useSelector(
    (state) => state.favorites.favorites.length
  );

  const menuItems = [
    {
      text: "Home",
      icon: <HomeRoundedIcon />,
      path: "/home",
    },
    {
      text: "Favorites",
      icon: (
        <Badge
          badgeContent={favoriteCount}
          color="error"
          max={99}
        >
          <FavoriteRoundedIcon />
        </Badge>
      ),
      path: "/favorites",
    },
    {
      text: "About",
      icon: <InfoRoundedIcon />,
      path: "/about",
    },
    {
      text: "Bug Report",
      icon: <BugReportRoundedIcon />,
      path: "/bug-report",
    },
    {
      text: "Contact",
      icon: <MailRoundedIcon />,
      path: "/contact",
    },
  ];

  return (
    <>
      <IconButton
        color="inherit"
        onClick={() => setOpen(true)}
      >
        <MenuRoundedIcon />
      </IconButton>

      <Drawer
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
      >
        <Box
          sx={{
            width: 270,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            bgcolor: "background.paper",
          }}
        >
          {/* Drawer Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              p: 2
            }}
          >
            <MovieRoundedIcon
              color="primary"
              sx={{ fontSize: 30 }}
            />

            <Typography
              variant="h6"
              fontWeight={600}
            >
              Movie Explorer
            </Typography>
          </Box>

          <Divider />

          {/* Navigation */}
          <List>
            {menuItems.map((item) => (
              <ListItemButton
                key={item.text}
                component={Link}
                to={item.path}
                selected={location.pathname === item.path}
                onClick={() => setOpen(false)}
              >
                <ListItemIcon>
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.text}
                />
              </ListItemButton>
            ))}
          </List>

          <Divider />

          {/* Search */}
          <Box
            sx={{
              p: 2,
            }}
          >
            <SearchBar closeDrawer={() => setOpen(false)} />
          </Box>
        </Box>
      </Drawer>
    </>
  );
}

export default MobileDrawer;