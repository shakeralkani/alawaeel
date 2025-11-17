import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import CustomPage from './pages/CustomPage';

// إنشاء ثيم مخصص للغة العربية
const theme = createTheme({
  direction: 'rtl',
  typography: {
    fontFamily: '"Tajawal", "Cairo", sans-serif',
  },
  palette: {
    primary: {
      main: '#4C74E6',
    },
    secondary: {
      main: '#44CBE8',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        <CustomPage />
      </div>
    </ThemeProvider>
  );
}

export default App;