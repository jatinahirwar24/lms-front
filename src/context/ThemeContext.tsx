"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useMemo,
} from "react";

import {
  theme,
  darkTheme,
  redLightTheme,
  redDarkTheme,
  blueLightTheme,
  blueDarkTheme,
} from "@/theme/theme";

import { ThemeProvider, Theme } from "@mui/material/styles";

type ThemeName =
  | "light"
  | "dark"
  | "red-light"
  | "red-dark"
  | "blue-light"
  | "blue-dark";

interface ThemeContextType {
  currentTheme: ThemeName;
  setThemeName: (theme: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const CustomThemeProvider = ({ children }: { children: ReactNode }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>("light");
  const [mounted, setMounted] = useState(false);

  // Load theme from localStorage only on client
  useEffect(() => {
    const saved = localStorage.getItem("theme") as ThemeName;
    setCurrentTheme(saved || "light");
    setMounted(true);
  }, []);

  const muiTheme: Theme = useMemo(() => {
    switch (currentTheme) {
      case "light":
        return theme;
      case "dark":
        return darkTheme;
      case "red-light":
        return redLightTheme;
      case "red-dark":
        return redDarkTheme;
      case "blue-light":
        return blueLightTheme;
      case "blue-dark":
        return blueDarkTheme;
      default:
        return theme;
    }
  }, [currentTheme]);

  const changeTheme = (name: ThemeName) => {
    setCurrentTheme(name);
    localStorage.setItem("theme", name);
  };

  // Prevent hydration mismatch
  if (!mounted) return null;

  return (
    <ThemeContext.Provider value={{ currentTheme, setThemeName: changeTheme }}>
      <ThemeProvider theme={muiTheme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useThemeSwitcher = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useThemeSwitcher must be used inside provider");
  return ctx;
};
