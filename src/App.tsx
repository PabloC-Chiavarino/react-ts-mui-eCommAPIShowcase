import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import Router from './router/router';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router />
    </ThemeProvider>
  );
}

export default App;
