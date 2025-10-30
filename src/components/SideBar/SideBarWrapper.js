import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import SideBar from '.';
import styles from './index.module.scss';
const SideBarWrapper = ({ children }) => {
    const { pathname } = useLocation();
    return (pathname.startsWith('/login') || pathname.startsWith('/signup')) ? _jsx(_Fragment, { children: children }) : _jsxs(Box, { className: styles.sideBarWrapper, children: [_jsx(SideBar, {}), children] });
};
export default SideBarWrapper;
