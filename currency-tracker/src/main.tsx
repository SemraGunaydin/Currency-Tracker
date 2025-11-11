import React from "react";
import ReactDOM from "react-dom/client";
import './index.css'
import App from './App'
import {createTheme, ThemeProvider } from "@mui/material/styles";
import  CssBaseline from "@mui/material/CssBaseline";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";


// create MUI theme (optional customatization)
const theme = createTheme({
  palette:{
    mode: 'light',
    primary:{main:"#1976d2"},
  },
})

// Create React Query Client
const queryClient = new QueryClient();


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
