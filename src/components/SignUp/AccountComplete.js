import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import cx from 'classnames';
import { Paper, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import styles from '@/styles/common.module.scss';
import authStyles from './index.module.scss';
const AccountComplete = () => {
    return _jsx(Paper, { className: authStyles.accountCompletePaper, children: _jsxs(Paper, { className: authStyles.accountCompletePanel, children: [_jsx("img", { src: '/assets/images/party 1.png', className: styles.mb15, alt: 'Not Found' }), _jsx(Typography, { className: cx(authStyles.authPageHeader, styles.mb7), children: "Account Setup Complete" }), _jsx(Typography, { className: cx(authStyles.accountCompleteDescription, styles.mb12), children: "Your account has been successfully created, and all the necessary security measures have been set up. You're now ready to explore and enjoy all the features our platform has to offer." }), _jsx(Link, { to: '/dashboard', children: _jsx(Button, { className: cx(styles.primaryButton, styles.mb6, styles.w60), children: "Go to Dashboard" }) })] }) });
};
export default AccountComplete;
