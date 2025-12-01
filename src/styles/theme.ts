import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1d1c1e', // '#e7816b', // główny kolor
      light: '#979797', // jaśniejszy odcień
      dark: '#333136', // ciemniejszy odcień
      contrastText: '#ffffff', // kolor tekstu na tym tle
    },
    secondary: {
      main: '#ffad9b',
      contrastText: '#fff',
    },
    background: {
      default: '#1d1c1e',
    },
  },
});

export default theme;
