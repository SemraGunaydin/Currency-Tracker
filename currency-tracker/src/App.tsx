import type { FC } from "react";
import Home from "./pages/home";
import {Container, Typography} from '@mui/material';


const App:FC = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 , mb:6}}>
      <Typography 
      variant="h4" 
      component="h1"
      fontWeight="bold" 
      gutterBottom
      textAlign="center">
      </Typography>
      <Home/>
    </Container>
  );
};

export default App;