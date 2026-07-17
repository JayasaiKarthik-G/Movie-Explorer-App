import React, { useMemo } from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";
import { Provider, useSelector } from "react-redux";

import {
  ThemeProvider,
  CssBaseline
} from "@mui/material";

import App from "./App";
import { store } from "./app/store";
import theme from "./theme/theme";

function AppTheme() {
  const themeColor = useSelector(
    (state) => state.theme.color
  );

  const appTheme = useMemo(
    () => theme(themeColor),
    [themeColor]
  );

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  );
}

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <Provider store={store}>
      <AppTheme />
    </Provider>
  </React.StrictMode>
);