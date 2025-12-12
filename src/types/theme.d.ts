import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme {
    customSpacing: (multiplier: number) => string;
  }
  
  interface ThemeOptions {
    customSpacing?: (multiplier: number) => string;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    gradient: true;
    dashed: true;
  }
}