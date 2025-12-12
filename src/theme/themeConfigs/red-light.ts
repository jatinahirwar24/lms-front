import { createTheme } from "@mui/material";
import { themeConfig } from "../theme";

export const redLightTheme = createTheme({
  ...themeConfig,
  palette: {
    mode: "light",
    primary: {
      main: "#c44a37",
      light: "#e57b6b",
      dark: "#8f2c1f",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#f4e8e5",
      light: "#faf6f5",
      dark: "#bfb4b1",
      contrastText: "#54433f",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
    },
    text: {
      primary: "#2b2926",
      secondary: "#54433f",
      disabled: "#9f9c9a",
    },
    neutral: {
      main: "#e7e0dd",
      light: "#f6f3f2",
      dark: "#54433f",
      contrastText: "#ffffff",
    },
  },
});
