import { useTheme as useMUITheme } from '@mui/material/styles';
import { useTheme } from '@/components/ThemeProvider/ThemeProvider';

export const useCustomTheme = () => {
  const muiTheme = useMUITheme();
  const themeContext = useTheme();

  return {
    ...muiTheme,
    ...themeContext,
    // Add any custom theme utilities here
    isDarkMode: themeContext.mode === 'dark',
    getColor: (colorName: string) => {
      // Custom color utility
      const colors: Record<string, string> = {
        'primary-light': muiTheme.palette.primary.light,
        'primary-main': muiTheme.palette.primary.main,
        'primary-dark': muiTheme.palette.primary.dark,
        // Add more colors as needed
      };
      return colors[colorName] || colorName;
    },
  };
};