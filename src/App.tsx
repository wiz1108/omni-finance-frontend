import {
  Routes,
  Route,
  Navigate
} from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'

import SignUp from './pages/SignUp'
import Verification from './pages/Verification'
import TwoFA from './pages/TwoFA'
import BioSetup from './pages/BioSetup'
import AccountComplete from './pages/AccountComplete'

import theme from './constants/theme'

import './App.css'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/2fa" element={<TwoFA />} />
        <Route path="/biosetup" element={<BioSetup />} />
        <Route path="/account-complete" element={<AccountComplete />} />
        <Route path="*" element={<Navigate to='/signup' />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App
