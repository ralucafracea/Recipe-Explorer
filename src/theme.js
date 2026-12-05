import { createTheme, responsiveFontSizes } from '@mui/material/styles';

let theme = createTheme({
  palette: {
    primary: { main: '#111111', contrastText: '#FFFFFF' },
    secondary: { main: '#EBE5DB', contrastText: '#111111' },
    background: { default: '#FFF9F2', paper: '#FFFFFF' },
    text: { primary: '#111111', secondary: '#555555' },
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
    h1: { fontFamily: '"DM Serif Display", serif' },
    h2: { fontFamily: '"DM Serif Display", serif' },
    h3: { fontFamily: '"DM Serif Display", serif' },
    h6: { fontFamily: '"Noto Serif Display", serif', fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
});

theme = responsiveFontSizes(theme);

export default theme;