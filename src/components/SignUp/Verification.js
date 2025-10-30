import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { Paper, Typography, Box, Chip, Button, Link as MuiLink, TextField } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import styles from '@/styles/common.module.scss';
import authStyles from '@/components/SignUp/index.module.scss';
const Verification = () => {
    return _jsx(Paper, { className: authStyles.basePaper, children: _jsxs(Paper, { className: authStyles.inputPanel, children: [_jsx(Link, { className: styles.noDecoration, to: '/signup', children: _jsxs(Box, { className: cx(authStyles.backContainer, styles.mb10), children: [_jsx(ArrowBackIcon, { className: cx(styles.mr2, styles.fs20) }), _jsx(Typography, { className: authStyles.backText, children: "Back" })] }) }), _jsx(Typography, { className: cx(authStyles.authPageHeader, styles.mb7), children: "Verification" }), _jsx(Chip, { label: 'We have sent a verification code to your email-hermes8527@gmmail.com', className: cx(authStyles.successMsg, styles.mb6, styles.p4) }), _jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb3), children: "Verification Code" }), _jsx(TextField, { placeholder: 'Enter verification code', className: cx(authStyles.inputField, styles.mb3), variant: 'outlined' }), _jsx(Box, { className: cx(styles.containerEnd, styles.mb12), children: _jsx(MuiLink, { href: '/signin', className: cx(authStyles.authLink, styles.textPrimary), children: "Change Email" }) }), _jsx(Link, { to: '/signup/2fa', children: _jsx(Button, { className: cx(styles.primaryButton, styles.mb6), children: "Submit" }) })] }) });
};
export default Verification;
