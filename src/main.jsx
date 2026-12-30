import { StrictMode, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import './index.css';
import App from './App.jsx';
import { CssBaseline } from '@mui/material';

const cacheRtl = createCache({
  key: 'nuirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

const theme = createTheme({
  direction: 'rtl',
})

const getAppTheme = (mode) => 
  createTheme({
    diraction: 'rtl',
    palette: {
      mode,
      primary: {main: '#1976d2'},
      secondary: {main: '#9c27b0'}
    },
    typography: {
      fontFamily: '"Rubik", "Arial", sans-serif',
    },
  });

function Root(){
  const [mode, setMode] = useState('light');
  const theme = useMemo(() => getAppTheme(mode), [mode]);

  return(
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        <CssBaseline/>
        <BrowserRouter>
        <App mode={mode} onToggleMode={() => setMode((m) => (m === 'light' ? 'dark' : 'light'))}/>
        </BrowserRouter>
      </ThemeProvider>
    </CacheProvider>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root/>
  </StrictMode>
);
