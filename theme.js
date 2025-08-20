import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#2d8cff' },
    secondary: { main: '#00b894' },
    background: { default: '#232536', paper: '#232536' },
    text: { primary: '#f8f8f2', secondary: '#b2bec3' }
  },
  shape: { borderRadius: 12 }
});
export default theme;