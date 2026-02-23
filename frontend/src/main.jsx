import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "dark", // cambia a "light" si quieres
    primary: { main: "#90caf9" },
    background: {
      default: "#0b1220",
      paper: "#101a2f",
    },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);