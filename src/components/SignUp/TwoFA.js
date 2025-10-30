import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { Paper, Typography, Box, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PrimarySwitch from '@/components/common/Switch';
import styles from '@/styles/common.module.scss';
import authStyles from '@/components/SignUp/index.module.scss';
const TwoFA = () => {
    return _jsx(Paper, { className: authStyles.basePaper, children: _jsxs(Paper, { className: authStyles.inputPanel, children: [_jsxs(Box, { className: cx(styles.containerBetween, styles.mb10), children: [_jsx(Link, { className: styles.noDecoration, to: '/signup/verification', children: _jsxs(Box, { className: authStyles.backContainer, children: [_jsx(ArrowBackIcon, { className: cx(styles.mr2, styles.fs20) }), _jsx(Typography, { className: authStyles.backText, children: "Back" })] }) }), _jsx(Typography, { className: authStyles.skipText, children: "Skip" })] }), _jsx(Typography, { className: cx(authStyles.authPageHeader, styles.mb12), children: "Set up 2 Factor Authentication" }), _jsx(Typography, { className: cx(authStyles.authNote, styles.mb8), children: "Choose how you want the security codes sent to you." }), _jsx(Typography, { className: cx(authStyles.tfaLabel, styles.mb4), children: "Phone Number Authentication" }), _jsxs(Box, { className: cx(authStyles.tfaContainerBetween, styles.mb10), children: [_jsx(Typography, { className: authStyles.tfaDescription, children: "We will send the log in codes to the number you already provided." }), _jsx(PrimarySwitch, {})] }), _jsx(Typography, { className: cx(authStyles.tfaLabel, styles.mb4), children: "Email Authentication" }), _jsxs(Box, { className: cx(authStyles.tfaContainerBetween, styles.mb10), children: [_jsx(Typography, { className: authStyles.tfaDescription, children: "We wil lsend the log in codes to the email you already provided." }), _jsx(PrimarySwitch, {})] }), _jsx(Link, { to: '/signup/bio-setup', children: _jsx(Button, { className: cx(styles.primaryButton, styles.mb6), children: "Set Up" }) })] }) });
};
export default TwoFA;
