import { createTheme } from '@mui/material/styles'

export const paletteTokens = {
  primaryBlue: '#0b5299',
  primaryBlueHover: '#08417a',
  primaryBlueTint: 'rgba(11, 82, 153, 0.08)',
  goldAccent: '#be9337',
  goldTint: 'rgba(190, 147, 55, 0.12)',
  orangeAccent: '#d06c38',
  orangeTint: 'rgba(208, 108, 56, 0.10)',
  darkText: '#303032',
  mutedText: '#5A606B',
  background: '#F8F9FB',
  cardBackground: '#FFFFFF',
  border: '#E5E7EB',
  subtleSurface: '#F1F4F8',
}

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: paletteTokens.primaryBlue,
      dark: paletteTokens.primaryBlueHover,
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: paletteTokens.goldAccent,
      contrastText: '#FFFFFF',
    },
    warning: {
      main: paletteTokens.orangeAccent,
    },
    text: {
      primary: paletteTokens.darkText,
      secondary: paletteTokens.mutedText,
    },
    background: {
      default: paletteTokens.background,
      paper: paletteTokens.cardBackground,
    },
    divider: paletteTokens.border,
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h1: {
      fontWeight: 700,
      letterSpacing: '-0.03em',
      lineHeight: 1.12,
      color: paletteTokens.darkText,
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.025em',
      lineHeight: 1.2,
      color: paletteTokens.darkText,
    },
    h3: {
      fontWeight: 600,
      letterSpacing: '-0.015em',
      lineHeight: 1.3,
      color: paletteTokens.darkText,
    },
    h4: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
      color: paletteTokens.darkText,
    },
    body1: {
      lineHeight: 1.7,
      color: paletteTokens.mutedText,
    },
    body2: {
      lineHeight: 1.6,
      color: paletteTokens.mutedText,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: '10px 20px',
          transition: 'background-color 180ms ease, border-color 180ms ease, color 180ms ease, transform 180ms ease',
        },
        containedPrimary: {
          backgroundColor: paletteTokens.primaryBlue,
          '&:hover': {
            backgroundColor: paletteTokens.primaryBlueHover,
          },
        },
        outlinedPrimary: {
          borderColor: paletteTokens.border,
          color: paletteTokens.darkText,
          backgroundColor: paletteTokens.cardBackground,
          '&:hover': {
            borderColor: paletteTokens.primaryBlue,
            backgroundColor: paletteTokens.primaryBlueTint,
            color: paletteTokens.primaryBlue,
          },
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderColor: paletteTokens.border,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontWeight: 500,
        },
      },
    },
  },
})

export default theme
