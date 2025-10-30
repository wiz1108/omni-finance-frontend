import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import errorStyles from './index.module.scss';
import styles from '@/styles/common.module.scss';
const NotFound = () => _jsxs(Box, { className: errorStyles.container, children: [_jsx("img", { src: '/assets/images/errors/404.png', width: 447, height: 400, className: styles.mb12 }), _jsx(Typography, { className: errorStyles.errorTitle, children: "OOPS! PAGE NOT FOUND" }), _jsx(Typography, { className: errorStyles.errorDescription, children: "Maybe it was removed, renamed, or never existed in the first place" }), _jsx(Link, { to: '/dashboard', children: _jsx(Button, { className: errorStyles.button, children: "Go Back to Homepage" }) })] });
export default NotFound;
