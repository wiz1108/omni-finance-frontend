import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLocation } from 'react-router-dom';
import { Badge, Box, Divider, FormControl, IconButton, InputAdornment, MenuItem, Select, TextField } from '@mui/material';
import { Language, KeyboardArrowDown, NotificationsOutlined } from '@mui/icons-material';
import styles from '@/styles/common.module.scss';
import navBarStyles from './index.module.scss';
const NavBar = () => {
    const { pathname } = useLocation();
    return (pathname.startsWith('/login') || pathname.startsWith('/signup')) ? _jsx(_Fragment, {}) : _jsxs(Box, { className: navBarStyles.navBar, children: [_jsxs(Box, { className: navBarStyles.logoPanel, children: [_jsx("img", { src: '/assets/images/logo.png', alt: 'Not Found' }), "Omni Finance"] }), _jsxs(Box, { className: navBarStyles.rightNavPanel, children: [_jsx(TextField, { placeholder: 'Search here', className: `${navBarStyles.searchBox} ${styles.mr12}`, variant: 'outlined', slotProps: {
                            input: {
                                startAdornment: (_jsx(InputAdornment, { position: 'start', children: _jsx("img", { src: '/assets/icons/search.png', alt: 'Not Found' }) })),
                            },
                        }, sx: {
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                            },
                        } }), _jsx(FormControl, { variant: 'standard', className: styles.mr10, sx: { m: 1, minWidth: 120 }, children: _jsxs(Select, { labelId: 'demo-simple-select-standard-label', id: 'demo-simple-select-standard', defaultValue: 'en', inputProps: { 'aria-label': 'Without label' }, IconComponent: KeyboardArrowDown, sx: {
                                '&:before': { borderBottom: 'none' },
                                '&:after': { borderBottom: 'none' },
                                '&:hover:not(.Mui-disabled):before': { borderBottom: 'none' }, // Remove hover underline
                            }, className: styles.languageSelect, renderValue: (selected) => {
                                return (_jsxs(Box, { className: navBarStyles.languageItem, children: [_jsx(Language, { className: navBarStyles.languageIcon }), selected === 'en' ? 'English' : selected === 'es' ? 'Spanish' : selected === 'pr' ? 'Portugal' : ''] }));
                            }, children: [_jsxs(MenuItem, { value: 'en', className: navBarStyles.languageItem, children: [_jsx(Language, { className: navBarStyles.languageIcon }), "English"] }), _jsxs(MenuItem, { value: 'es', className: navBarStyles.languageItem, children: [_jsx(Language, { className: navBarStyles.languageIcon }), "Spanish"] }), _jsxs(MenuItem, { value: 'pr', className: navBarStyles.languageItem, children: [_jsx(Language, { className: navBarStyles.languageIcon }), "Portuguese"] })] }) }), _jsx(IconButton, { size: 'large', "aria-label": 'show 17 new notifications', color: 'inherit', className: styles.mr30px, children: _jsx(Badge, { badgeContent: '', color: 'primary', sx: {
                                '& .MuiBadge-badge': {
                                    minWidth: '12px',
                                    height: '12px',
                                    fontSize: '0.6rem',
                                    padding: '0', // Remove any padding
                                },
                            }, children: _jsx(NotificationsOutlined, {}) }) }), _jsx(Divider, { orientation: 'vertical', flexItem: true, className: `${styles.mr5} ${navBarStyles.divider}` }), _jsx("img", { src: '/assets/images/profile.png', alt: 'Not Found', width: 44, height: 44, className: navBarStyles.profileImage })] })] });
};
export default NavBar;
