import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import SideBarItem from './SideBarItem';
import SideBarAccordionItem from './SideBarAccordionItem';
import sideBarStyles from './index.module.scss';
const SideBar = () => {
    const location = useLocation();
    const [trading, setTrading] = useState(location.pathname.startsWith('/trading-asset'));
    const [withdrawal, setWithdrawal] = useState(location.pathname.startsWith('/withdrawal'));
    return _jsxs(Box, { className: sideBarStyles.sideBarContainer, children: [_jsx(SideBarItem, { active: location.pathname.startsWith('/dashboard'), icon: 'category', label: 'Dashboard', link: '/dashboard' }), _jsx(SideBarAccordionItem, { icon: 'chart', label: 'Trading & Asset', labels: ['Asset Overview', 'Transaction History'], links: ['/trading-asset/assets', '/trading-asset/transactions'], open: trading, onExpand: expanded => setTrading(expanded) }), _jsx(SideBarAccordionItem, { icon: 'money-send', label: 'Withdrawal', labels: ['Crypto', 'Bank Accounts'], links: ['/withdrawal/crypto', '/withdrawal/bank'], open: withdrawal, onExpand: expanded => setWithdrawal(expanded) }), _jsx(SideBarItem, { active: location.pathname.startsWith('/payments'), icon: 'wallet', label: 'Payments', link: '/payments' }), _jsx(SideBarItem, { active: location.pathname.startsWith('/booking'), icon: 'calendar-tick', label: 'Booking', link: '/booking' }), _jsx(SideBarItem, { active: location.pathname.startsWith('/cards'), icon: 'ticket', label: 'Cards & Tickets', link: '/cards' }), _jsx(SideBarItem, { active: location.pathname.startsWith('/subscriptions'), icon: 'receipt', label: 'Subscriptions', link: '/subscriptions' }), _jsx(SideBarItem, { active: location.pathname.startsWith('/settings'), icon: 'setting', label: 'Settings', link: '/settings' }), _jsx(SideBarItem, { active: location.pathname.startsWith('/rewards'), icon: 'medal-ribbon', label: 'Interest & Rewards', link: '/rewards' }), _jsx(SideBarItem, { active: location.pathname.startsWith('/help-faq'), icon: 'question', label: 'Help & FAQ', link: '/help-faq' }), _jsx(SideBarItem, { active: location.pathname.startsWith('/terms'), icon: 'document', label: 'Terms & Conditions', link: '/terms' })] });
};
export default SideBar;
