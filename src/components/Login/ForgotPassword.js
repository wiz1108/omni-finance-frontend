import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { Paper, Typography, Box, Chip, Button, TextField } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import styles from '@/styles/common.module.scss';
import authStyles from '@/components/SignUp/index.module.scss';
const ForgotPassword = () => {
    return _jsx(Paper, { className: authStyles.basePaper, children: _jsxs(Paper, { className: authStyles.inputPanel, children: [_jsx(Link, { className: styles.noDecoration, to: '/login', children: _jsxs(Box, { className: cx(authStyles.backContainer, styles.mb10), children: [_jsx(ArrowBackIcon, { className: cx(styles.mr2, styles.fs20) }), _jsx(Typography, { className: authStyles.backText, children: "Back" })] }) }), _jsx(Typography, { className: cx(authStyles.authPageHeader, styles.mb7), children: "Forgot Password" }), _jsx(Chip, { label: 'Write your email to get the OTP for changing the password', className: cx(authStyles.warningMsg, styles.mb6, styles.p4), sx: { padding: '8px 16px !important' } }), _jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb3), children: "Email" }), _jsx(TextField, { placeholder: 'Write your email', className: cx(authStyles.inputField, styles.mb6), variant: 'outlined' }), _jsx(Link, { to: '/login/submit-otp', children: _jsx(Button, { className: cx(styles.primaryButton, styles.mb6), children: "Get OTP" }) })] }) });
};
export default ForgotPassword;
