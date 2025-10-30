import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import errorStyles from './index.module.scss';
import styles from '@/styles/common.module.scss';
const Error = () => _jsxs(Box, { className: errorStyles.container, children: [_jsx("img", { src: '/assets/images/errors/500.png', width: 447, height: 400, className: styles.mb12 }), _jsx(Typography, { className: errorStyles.errorTitle, children: "500 - Internal Server Error" }), _jsx(Typography, { className: errorStyles.errorDescription, children: "Something went wrong on our end. We're working to fix it" }), _jsx(Link, { to: '/dashboard', children: _jsx(Button, { className: errorStyles.button, children: "Go Back to Homepage" }) })] });
export default Error;
