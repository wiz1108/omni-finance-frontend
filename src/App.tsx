import {
  Routes,
  Route,
  Navigate
} from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'

import SignUp from './pages/SignUp/SignUp'
import SignUpVerification from './pages/SignUp/Verification'
import TwoFA from './pages/SignUp/TwoFA'
import BioSetup from './pages/SignUp/BioSetup'
import AccountComplete from './pages/SignUp/AccountComplete'
import Login from './pages/Login/Login'
import ForgotPassword from './pages/Login/ForgotPassword'
import SubmitOTP from './pages/Login/SubmitOTP'
import Verification from './pages/Login/Verification'
import Fingerprint from './pages/Login/Fingerprint'
import FaceRecognition from './pages/Login/FaceRecognition'
import Dashboard from './pages/Dashboard'
import AssetOverview from './pages/Trading/AssetOverview'
import TransactionHistory from './pages/Trading/TransactionHistory'
import Crypto from './pages/Withdrawal/Crypto'
import Bank from './pages/Withdrawal/Bank'
import Payments from './pages/Payments'
import Booking from './pages/Booking'
import FlightBooking from './pages/Booking/FlightBooking'
import ApartmentBooking from './pages/Booking/Apartment'
import ApartmentDetail from './pages/Booking/Apartment/Detail'
import Cards from './pages/Cards'
import Subscriptions from './pages/Subscriptions'
import Settings from './pages/Settings'
import Rewards from './pages/Rewards'
import NotFoundPage from './components/Errors/404'
import ErrorPage from './components/Errors/500'
import TermsAndConditions from './components/TermsAndConditions'
import HelpFAQ from './pages/HelpFAQ'
import Profile from './pages/Profile'

import NavBar from './components/NavBar'
import SideBarWrapper from './components/SideBar/SideBarWrapper'

import theme from './constants/theme'

import './App.css'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <CssBaseline />
        <NavBar />
        <SideBarWrapper>
          <Routes>
            <Route path="/signup/verification" element={<SignUpVerification />} />
            <Route path="/signup/2fa" element={<TwoFA />} />
            <Route path="/signup/bio-setup" element={<BioSetup />} />
            <Route path="/signup/account-complete" element={<AccountComplete />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login/forgot-password" element={<ForgotPassword />} />
            <Route path="/login/submit-otp" element={<SubmitOTP />} />
            <Route path="/login/verification" element={<Verification />} />
            <Route path="/login/fingerprint" element={<Fingerprint />} />
            <Route path="/login/face-recognition" element={<FaceRecognition />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/trading-asset/assets" element={<AssetOverview />} />
            <Route path="/trading-asset/transactions" element={<TransactionHistory />} />
            <Route path="/withdrawal/crypto" element={<Crypto />} />
            <Route path="/withdrawal/bank" element={<Bank />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/booking/flights" element={<FlightBooking />} />
            <Route path="/booking/apartment/:id" element={<ApartmentDetail />} />
            <Route path="/booking/apartment" element={<ApartmentBooking />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/cards" element={<Cards />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/rewards" element={<Rewards />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="/500" element={<ErrorPage />} />
            <Route path="/terms" element={<TermsAndConditions />} />
            <Route path="/help-faq" element={<HelpFAQ />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to='/signup' />} />
          </Routes>
        </SideBarWrapper>
      </LocalizationProvider>
    </ThemeProvider>
  );
}

export default App
