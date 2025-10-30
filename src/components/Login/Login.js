import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Paper, Typography, Button, Link as MuiLink, TextField, Box } from '@mui/material';
import cx from 'classnames';
import Tabs from '@/components/common/Tabs';
import styles from '@/styles/common.module.scss';
import authStyles from '@/components/SignUp/index.module.scss';
const Login = () => {
    const [tab, setTab] = useState('Password');
    const onTabChange = (e) => {
        setTab(e.target.innerText);
    };
    return _jsx(Paper, { className: authStyles.basePaper, children: _jsxs(Paper, { className: authStyles.inputPanel, children: [_jsx(Typography, { className: cx(authStyles.authPageHeader, styles.mb12), children: "Login" }), _jsx(Tabs, { labels: ['Password', 'Biometric'], className: styles.mb10, value: tab, onChange: onTabChange }), tab === 'Password' ? _jsxs(_Fragment, { children: [_jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb3), children: "Email" }), _jsx(TextField, { placeholder: 'Write email here', className: cx(authStyles.inputField, styles.mb6), variant: 'outlined' }), _jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb3), children: "Password" }), _jsx(TextField, { placeholder: 'Write password', type: 'password', className: cx(authStyles.inputField, styles.mb2), variant: 'outlined' }), _jsx(Box, { className: cx(styles.containerEnd, styles.mb12), children: _jsx(MuiLink, { href: '/login/forgot-password', className: `${authStyles.authLink} ${styles.textPrimary}`, children: "Forgot Password ?" }) })] }) : _jsxs(Box, { className: `${styles.containerBetween} ${styles.g6} ${styles.mb12}`, children: [_jsxs(Box, { className: `${authStyles.biometricContainer}`, children: [_jsx("img", { src: '/assets/images/barcode-scanner.png', alt: 'Not Found', width: 68, height: 68 }), "Fingerprint"] }), _jsxs(Box, { className: `${authStyles.biometricContainer}`, children: [_jsx("img", { src: '/assets/images/photo-camera.png', alt: 'Not Found', width: 68, height: 68 }), "Face Recognition"] })] }), _jsx(Link, { to: '/login/verification', children: _jsx(Button, { className: cx(styles.primaryButton, styles.mb6), children: "Login" }) }), _jsxs(Typography, { className: cx(authStyles.passiveText, styles.textCenter), children: ["Don't have an account? ", _jsx(MuiLink, { href: '/signup', className: authStyles.authLink, children: "Sign Up" })] })] }) });
};
export default Login;
