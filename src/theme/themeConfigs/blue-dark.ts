import { createTheme } from "@mui/material/styles";
import { themeConfig } from "../theme";

export const blueDarkTheme = createTheme({
  ...themeConfig,
  palette: {
    mode: "dark",
    primary: {
      main: "#4c6be0",
      light: "#7b92f0",
      dark: "#3549a3",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#7c86b1",
      light: "#a5accd",
      dark: "#5a617f",
      contrastText: "#f1f2fb",
    },
    background: {
      default: "#1d233a",
      paper: "#1d233a",
    },
    text: {
      primary: "#f1f2fb",
      secondary: "#7c86b1",
      disabled: "#a6adc8",
    },
    neutral: {
      main: "#363a48",
      light: "#4a4f63",
      dark: "#1d233a",
      contrastText: "#ffffff",
    },
  },
});
