import { createTheme, Theme, ThemeOptions } from '@mui/material/styles';

// Extend the Theme interface
declare module '@mui/material/styles' {
  interface Palette {
    neutral: {
      main: string;
      light: string;
      dark: string;
      contrastText: string;
    };
  }
  interface PaletteOptions {
    neutral?: {
      main?: string;
      light?: string;
      dark?: string;
      contrastText?: string;
    };
  }

  interface TypographyVariants {
    displayLarge: React.CSSProperties;
    displayMedium: React.CSSProperties;
    displaySmall: React.CSSProperties;
    labelLarge: React.CSSProperties;
    labelMedium: React.CSSProperties;
    labelSmall: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    displayLarge?: React.CSSProperties;
    displayMedium?: React.CSSProperties;
    displaySmall?: React.CSSProperties;
    labelLarge?: React.CSSProperties;
    labelMedium?: React.CSSProperties;
    labelSmall?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    displayLarge: true;
    displayMedium: true;
    displaySmall: true;
    labelLarge: true;
    labelMedium: true;
    labelSmall: true;
  }
}

// Custom theme configuration
export const themeConfig: ThemeOptions = {
  palette: {
    mode: 'light', // or 'dark'
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#9c27b0',
      light: '#ba68c8',
      dark: '#7b1fa2',
      contrastText: '#ffffff',
    },
    error: {
      main: '#d32f2f',
      light: '#ef5350',
      dark: '#c62828',
    },
    warning: {
      main: '#ed6c02',
      light: '#ff9800',
      dark: '#e65100',
    },
    info: {
      main: '#0288d1',
      light: '#03a9f4',
      dark: '#01579b',
    },
    success: {
      main: '#2e7d32',
      light: '#4caf50',
      dark: '#1b5e20',
    },
    neutral: {
      main: '#64748B',
      light: '#94A3B8',
      dark: '#475569',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#1e293b',
      secondary: '#64748b',
      disabled: '#94a3b8',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    // Display variants
    displayLarge: {
      fontSize: '3.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    displayMedium: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
    },
    displaySmall: {
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1.4,
      letterSpacing: '0',
    },
    // Heading variants
    h1: {
      fontSize: '2.25rem',
      fontWeight: 700,
      lineHeight: 1.3,
    },
    h2: {
      fontSize: '1.875rem',
      fontWeight: 700,
      lineHeight: 1.35,
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    // Body variants
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    // Label variants
    labelLarge: {
      fontSize: '0.875rem',
      fontWeight: 600,
      lineHeight: 1.4,
      letterSpacing: '0.01em',
    },
    labelMedium: {
      fontSize: '0.75rem',
      fontWeight: 600,
      lineHeight: 1.4,
      letterSpacing: '0.01em',
    },
    labelSmall: {
      fontSize: '0.625rem',
      fontWeight: 600,
      lineHeight: 1.4,
      letterSpacing: '0.01em',
    },
    // Button variant
    button: {
      fontSize: '0.875rem',
      fontWeight: 600,
      textTransform: 'none',
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.4,
    },
    overline: {
      fontSize: '0.625rem',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
  },
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          padding: '10px 24px',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
          },
        },
      },
      defaultProps: {
        disableElevation: true,
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
          },
        },
      },
    },
  },
};

// Create and export the theme
export const theme: Theme = createTheme(themeConfig);

// Optional: Dark theme variant
export const darkTheme: Theme = createTheme({
  ...themeConfig,
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
      light: '#e3f2fd',
      dark: '#42a5f5',
    },
    secondary: {
      main: '#ce93d8',
      light: '#f3e5f5',
      dark: '#ab47bc',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0b0b0',
      disabled: '#6d6d6d',
    },
    neutral: themeConfig.palette?.neutral,
  },
});


export const redLightTheme = createTheme({
  ...themeConfig,
  palette: {
    mode: "light",
    primary: { main: "#c44a37", contrastText: "#ffffff" },
    secondary: { main: "#f4e8e5", contrastText: "#54433f" },
    background: { default: "#ffffff", paper: "#ffffff" },
    text: { primary: "#2b2926", secondary: "#54433f" },
    neutral: { main: "#e7e0dd", light: "#f6f3f2", dark: "#54433f", contrastText: "#ffffff" }
  }
});

export const redDarkTheme = createTheme({
  ...themeConfig,
  palette: {
    mode: "dark",
    primary: { main: "#e45c49", contrastText: "#ffffff" },
    secondary: { main: "#7f6a66", contrastText: "#f6f3f2" },
    background: { default: "#2b2926", paper: "#2b2926" },
    text: { primary: "#f6f3f2", secondary: "#7f6a66" },
    neutral: { main: "#3b3633", light: "#4b4543", dark: "#2b2926", contrastText: "#ffffff" }
  }
});

export const blueLightTheme = createTheme({
  ...themeConfig,
  palette: {
    mode: "light",
    primary: { main: "#3c59c5", contrastText: "#ffffff" },
    secondary: { main: "#edf0f9", contrastText: "#1d233a" },
    background: { default: "#ffffff", paper: "#ffffff" },
    text: { primary: "#1d233a", secondary: "#3c59c5" },
    neutral: { main: "#e0e4f3", light: "#f3f5fc", dark: "#1d233a", contrastText: "#ffffff" }
  }
});

export const blueDarkTheme = createTheme({
  ...themeConfig,
  palette: {
    mode: "dark",
    primary: { main: "#4c6be0", contrastText: "#ffffff" },
    secondary: { main: "#7c86b1", contrastText: "#f1f2fb" },
    background: { default: "#1d233a", paper: "#1d233a" },
    text: { primary: "#f1f2fb", secondary: "#7c86b1" },
    neutral: { main: "#363a48", light: "#4a4f63", dark: "#1d233a", contrastText: "#ffffff" }
  }
});



// Helper function for custom spacing
export const customSpacing = (multiplier: number): string => {
  return `${theme.spacing(multiplier)}`;
};

// Helper function for responsive typography
export const responsiveTypography = {
  h1: {
    fontSize: '2.25rem',
    '@media (min-width:600px)': {
      fontSize: '2.5rem',
    },
    '@media (min-width:960px)': {
      fontSize: '3rem',
    },
  },
  // Add more responsive typography as needed
};