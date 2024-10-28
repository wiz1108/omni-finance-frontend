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
        <Route path="/signup/verification" element={<Verification />} />
        <Route path="/signup/2fa" element={<TwoFA />} />
        <Route path="/signup/bio-setup" element={<BioSetup />} />
        <Route path="/signup/account-complete" element={<AccountComplete />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<Navigate to='/signup' />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App
