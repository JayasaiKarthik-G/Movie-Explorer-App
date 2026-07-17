import { useState } from "react";

import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Tooltip
} from "@mui/material";

import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

import { useDispatch, useSelector } from "react-redux";

import { changeTheme } from "../../features/theme/themeSlice";

function ThemeSwitcher() {
  const dispatch = useDispatch();

  const currentTheme = useSelector(
    (state) => state.theme.color
  );

  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);

  const themes = [
    {
      name: "Green",
      value: "green",
      color: "#8BC34A",
    },
    {
      name: "Blue",
      value: "blue",
      color: "#2196F3",
    },
    {
      name: "Purple",
      value: "purple",
      color: "#9C27B0",
    },
    {
      name: "Red",
      value: "red",
      color: "#F44336",
    },
    {
      name: "Yellow",
      value: "yellow",
      color: "#FFC107",
    },
  ];

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleThemeChange = (theme) => {
    dispatch(changeTheme(theme));
    handleClose();
  };

  return (
    <>
      <Tooltip title="Theme Color">
        <IconButton
          color="primary"
          onClick={handleOpen}
        >
          <PaletteRoundedIcon />
        </IconButton>
      </Tooltip>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        PaperProps={{
          sx: {
            minWidth: 190,
            borderRadius: 2,
          },
        }}
      >
        {themes.map((theme) => (
          <MenuItem
            key={theme.value}
            selected={
              currentTheme === theme.value
            }
            onClick={() =>
              handleThemeChange(theme.value)
            }
          >
            <ListItemIcon>
              <Box
                sx={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  bgcolor: theme.color,
                  border:
                    "1px solid rgba(255,255,255,.25)",
                }}
              />
            </ListItemIcon>

            <ListItemText>
              {theme.name}
            </ListItemText>

            {currentTheme ===
              theme.value && (
              <CheckRoundedIcon
                color="primary"
                fontSize="small"
              />
            )}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

export default ThemeSwitcher;