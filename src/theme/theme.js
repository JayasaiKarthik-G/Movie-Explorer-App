import { createTheme } from "@mui/material/styles";

const colors = {
  green: {
    primary: "#8BC34A",
    secondary: "#4CAF50",
  },

  blue: {
    primary: "#2196F3",
    secondary: "#1976D2",
  },

  purple: {
    primary: "#9C27B0",
    secondary: "#7B1FA2",
  },

  red: {
    primary: "#F44336",
    secondary: "#D32F2F",
  },

  yellow: {
    primary: "#FFC107",
    secondary: "#FFA000",
  },
};

const background = {
  default: "#282828",
  paper: "#2C2E30",
};

const text = {
  primary: "#FFFFFF",
  secondary: "#BDBDBD",
};

const theme = (color = "green") => {
  const selected =
    colors[color] || colors.green;

  return createTheme({
    palette: {
      mode: "dark",

      primary: {
        main: selected.primary,
      },

      secondary: {
        main: selected.secondary,
      },

      success: {
        main: "#66BB6A",
      },

      warning: {
        main: "#FFC107",
      },

      error: {
        main: "#EF5350",
      },

      background,

      text,
    },

    typography: {
      fontFamily: [
        "Poppins",
        "Roboto",
        "sans-serif",
      ].join(","),

      h3: {
        fontWeight: 700,
      },

      h4: {
        fontWeight: 700,
      },

      h5: {
        fontWeight: 600,
      },

      h6: {
        fontWeight: 600,
      },

      button: {
        textTransform: "none",
        fontWeight: 600,
      },
    },

    shape: {
      borderRadius: 16,
    },

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor:
              background.default,
            scrollBehavior: "smooth",
          },
        },
      },

      MuiAppBar: {
        styleOverrides: {
          root: {
            background:
              background.paper,
            boxShadow: "none",
            borderBottom:
              "1px solid rgba(255,255,255,.08)",
          },
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: {
            background:
              background.paper,
            backgroundImage: "none",
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            background: "#333",
            borderRadius: 18,
            overflow: "hidden",
            transition:
              "all .35s ease",

            "&:hover": {
              transform:
                "translateY(-8px)",

              boxShadow:
                "0 18px 35px rgba(0,0,0,.35)",
            },
          },
        },
      },

      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            paddingInline: 18,
            fontWeight: 600,
          },
        },
      },

      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            fontWeight: 500,
          },
        },
      },

      MuiIconButton: {
        styleOverrides: {
          root: {
            transition:
              "transform .25s ease",

            "&:hover": {
              transform:
                "scale(1.08)",
            },
          },
        },
      },

      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: 14,
          },
        },
      },

      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            fontSize: "0.8rem",
          },
        },
      },
    },
  });
};

export default theme;