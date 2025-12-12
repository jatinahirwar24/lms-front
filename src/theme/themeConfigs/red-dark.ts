import { createTheme } from "@mui/material/styles";
import { themeConfig } from "../theme";

export const redDarkTheme = createTheme({
  ...themeConfig,
  palette: {
    mode: "dark",
    primary: {
      main: "#e45c49",
      light: "#f18e7f",
      dark: "#a33c2e",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#7f6a66",
      light: "#a89792",
      dark: "#54423f",
      contrastText: "#f6f3f2",
    },
    background: {
      default: "#2b2926",
      paper: "#2b2926",
    },
    text: {
      primary: "#f6f3f2",
      secondary: "#7f6a66",
      disabled: "#8f8785",
    },
    neutral: {
      main: "#3b3633",
      light: "#4b4543",
      dark: "#2b2926",
      contrastText: "#ffffff",
    },
  },
});
