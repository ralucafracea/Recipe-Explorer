import { createTheme, responsiveFontSizes } from '@mui/material/styles';

let theme = createTheme({
    palette: {
    primary: { main: '#111111', contrastText: '#FFFFFF' },
    secondary: { main: '#ECE6DB', contrastText: '#111111' },
    background: { default: '#FFFBF4', paper: '#ECE6DB' },
    text: { primary: '#111111', secondary: '#555555' },
  },
    typography: {
    fontFamily: '"Inter", sans-serif',
    h1: { fontFamily: '"DM Serif Display", serif', fontWeight: 400 },
    h2: { fontFamily: '"DM Serif Display", serif', fontWeight: 400 },
    h3: { fontFamily: '"DM Serif Display", serif', fontWeight: 400 },
    h4: { fontFamily: '"DM Serif Display", serif', fontWeight: 400 },
    h5: { fontFamily: '"DM Serif Display", serif', fontWeight: 400 },
    h6: { fontFamily: '"DM Serif Display", serif', fontWeight: 400 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiInputBase: {
      styleOverrides: {
                input: { fontFamily: '"Baskervville", serif',fontWeight: 500,fontVariantNumeric: 'lining-nums' },
      },
    },
  },
  shape: { borderRadius: 12 },
});

theme = responsiveFontSizes(theme);

export default theme;