"use client";

import { useThemeSwitcher } from "@/context/ThemeContext";
import { MenuItem, Select } from "@mui/material";

export default function ThemeSwitcher() {
  const { currentTheme, setThemeName } = useThemeSwitcher();

  return (
    <Select
      size="small"
      value={currentTheme}
      onChange={(e) => setThemeName(e.target.value as any)}
      sx={{ minWidth: 160 }}
    >
      <MenuItem value="light">Light</MenuItem>
      <MenuItem value="dark">Dark</MenuItem>
      <MenuItem value="red-light">Red Light</MenuItem>
      <MenuItem value="red-dark">Red Dark</MenuItem>
      <MenuItem value="blue-light">Blue Light</MenuItem>
      <MenuItem value="blue-dark">Blue Dark</MenuItem>
    </Select>
  );
}
