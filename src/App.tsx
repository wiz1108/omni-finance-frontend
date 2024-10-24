import {
  Routes,
  Route
} from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material';

import SignUp from './pages/Signup'
import Verification from './pages/Verification'

import theme from './constants/theme';

import './App.css'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<div>Home</div>} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verification" element={<Verification />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App
