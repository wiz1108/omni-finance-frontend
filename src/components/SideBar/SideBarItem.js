import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { Box } from '@mui/material';
import styles from './index.module.scss';
const SideBarItem = ({ icon, active, label, link }) => {
    return _jsx(Link, { to: link || '', className: styles.sideBarLink, children: _jsxs(Box, { className: `${styles.sideBarItem} ${active ? styles.sideBarItemActive : ''}`, children: [_jsx("img", { src: active ? `/assets/icons/${icon}-light.png` : `/assets/icons/${icon}-dark.png`, width: 24, height: 24, alt: 'Not Found' }), label] }) });
};
export default SideBarItem;
