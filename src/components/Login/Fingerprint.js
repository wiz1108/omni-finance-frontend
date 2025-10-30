import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { Paper, Typography, Button, Link as MuiLink, Box } from '@mui/material';
import Tabs from '@/components/common/Tabs';
import styles from '@/styles/common.module.scss';
import authStyles from '@/components/SignUp/index.module.scss';
const Fingerprint = () => {
    const [tab, setTab] = useState('Biometric');
    const onTabChange = (e) => {
        setTab(e.target.innerText);
    };
    return _jsx(Paper, { className: authStyles.basePaper, children: _jsxs(Paper, { className: authStyles.inputPanel, children: [_jsx(Typography, { className: cx(authStyles.authPageHeader, styles.mb12), children: "Login" }), _jsx(Tabs, { labels: ['Password', 'Biometric'], className: styles.mb10, value: tab, onChange: onTabChange }), _jsxs(Box, { className: styles.containerBetween, children: [_jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb6), children: "Fingerprint" }), _jsxs(Box, { className: authStyles.biometricAuthResult, children: [_jsx("img", { src: '/assets/icons/error.png', alt: 'Not Found', width: 24, height: 24 }), "Fingerprint doesn't match"] })] }), _jsxs(Box, { className: cx(authStyles.biometricContainer, styles.mb10), sx: { width: '480px', height: '280px !important' }, children: [_jsx("img", { src: '/assets/images/barcode-scanner.png', alt: 'Not Found', width: 68, height: 68 }), "Fingerprint"] }), _jsx(Link, { to: '/login/verification', children: _jsx(Button, { className: cx(styles.primaryButton, styles.mb6), children: "Login" }) }), _jsxs(Typography, { className: cx(authStyles.passiveText, styles.textCenter), children: ["Don't have an account? ", _jsx(MuiLink, { href: '/signup', className: authStyles.authLink, children: "Sign Up" })] })] }) });
};
export default Fingerprint;
