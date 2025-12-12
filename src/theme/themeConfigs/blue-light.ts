import { createTheme } from "@mui/material/styles";
import { themeConfig } from "../theme";

export const blueLightTheme = createTheme({
  ...themeConfig,
  palette: {
    mode: "light",
    primary: {
      main: "#3c59c5",
      light: "#6d85e1",
      dark: "#243789",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#edf0f9",
      light: "#f7f8fd",
      dark: "#cacedb",
      contrastText: "#1d233a",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
    },
    text: {
      primary: "#1d233a",
      secondary: "#3c59c5",
      disabled: "#8f94ad",
    },
    neutral: {
      main: "#e0e4f3",
      light: "#f3f5fc",
      dark: "#1d233a",
      contrastText: "#ffffff",
    },
  },
});
