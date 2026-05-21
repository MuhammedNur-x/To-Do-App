import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createTheme , ThemeProvider } from '@mui/material/styles';
import { TostProvider } from './Context/TostContext.jsx';
import { TaskProvider } from './Context/TaskContext.jsx';


const theme = createTheme({
    palette: {
    primary: {
      main: '#ff9100',
    },
    secondary: {
      main: '#edf2ff',
    },
  },

  typography: {
    fontFamily: [
      'Alex'
    ]
  }
})




createRoot(document.getElementById('root')).render(
  <StrictMode>
      <ThemeProvider theme={theme}>
        <TaskProvider>
            <TostProvider>
                  <App />
            </TostProvider>
        </TaskProvider>
      </ThemeProvider>
  </StrictMode>,
)
