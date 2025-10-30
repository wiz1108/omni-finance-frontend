import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import cx from 'classnames';
import { Box, Button, Paper, Slider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import PaymentModal from './PaymentModal';
import ConfirmationModal from './PaymentModal/ConfirmationModal';
import CompletedModal from './CompletedModal';
import rewardsStyles from './index.module.scss';
import styles from '@/styles/common.module.scss';
const Rewards = () => {
    const [value, setValue] = useState(50);
    const [openPaymentModal, setOpenPaymentModal] = useState(false);
    const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
    const [openCompletedModal, setOpenCompletedModal] = useState(false);
    return _jsxs(Box, { className: rewardsStyles.container, children: [_jsx(Typography, { className: rewardsStyles.title, children: "Rewards" }), _jsxs(Box, { className: rewardsStyles.valuePanels, children: [_jsxs(Box, { className: rewardsStyles.leftPanel, children: [_jsx(Typography, { className: cx(rewardsStyles.numberValue, styles.mb4), children: "1305" }), _jsx(Typography, { className: cx(rewardsStyles.valueName, styles.mb10), children: "Rewards points" }), _jsx(Typography, { className: cx(rewardsStyles.point, styles.mb3), children: "250 Points = $5" }), _jsx(Typography, { className: cx(rewardsStyles.point, styles.mb10), children: "Redeemable Amount = $5.22" }), _jsx(Button, { variant: 'contained', className: rewardsStyles.claimButton, onClick: () => setOpenPaymentModal(true), children: "Claim Interest" })] }), _jsxs(Box, { className: rewardsStyles.rightPanel, children: [_jsxs(Box, { className: rewardsStyles.topRow, children: [_jsxs(Box, { children: [_jsx(Typography, { className: rewardsStyles.numberValue, children: "5100" }), _jsx(Typography, { className: rewardsStyles.valueName, children: "Tier Points" })] }), _jsx("img", { src: '/assets/images/objective.png', width: 80, height: 80 })] }), _jsxs(Box, { display: 'flex', flexDirection: 'column', alignItems: 'center', children: [_jsxs(Box, { className: rewardsStyles.levelContainer, children: [_jsx(Typography, { className: rewardsStyles.tierPointLevel, children: "Silver" }), _jsx(Typography, { className: rewardsStyles.tierPointLevel, children: "Gold" }), _jsx(Typography, { className: rewardsStyles.tierPointLevel, children: "Platinum" })] }), _jsxs(Box, { className: rewardsStyles.sliderContainer, children: [_jsx(Slider, { value: value, onChange: (_e, val) => {
                                                    console.log('new value:', val);
                                                    setValue(Array.isArray(val) ? val[0] : val);
                                                }, valueLabelDisplay: 'auto' // Displays value on top of the slider thumb
                                                , valueLabelFormat: (value) => `${value}`, step: 1, min: 0, max: 100, sx: {
                                                    color: '#1976d2',
                                                    height: 8,
                                                    '& .MuiSlider-thumb': {
                                                        width: 30,
                                                        height: 30,
                                                        backgroundColor: '#fff',
                                                        border: '8px solid currentColor',
                                                        zIndex: 100
                                                    },
                                                    '& .MuiSlider-rail': {
                                                        opacity: 0.2,
                                                        backgroundColor: '#bdbdbd', // Rail color
                                                    },
                                                    '& .MuiSlider-track': {
                                                        backgroundColor: '#1976d2',
                                                        height: '14px'
                                                    },
                                                } }), _jsx(Box, { className: rewardsStyles.startThumb }), _jsx(Box, { className: rewardsStyles.endThumb })] }), _jsxs(Box, { className: rewardsStyles.pointContainer, children: [_jsx(Typography, { className: rewardsStyles.tierPointLevel, children: "0" }), _jsx(Typography, { className: rewardsStyles.tierPointLevel, children: "5000" }), _jsx(Typography, { className: rewardsStyles.tierPointLevel, children: "10000 PTS" })] })] })] })] }), _jsx(Typography, { className: rewardsStyles.redemptionHistoryLabel, children: "Redemption History" }), _jsx(Box, { className: rewardsStyles.tableWrapper, children: _jsx(TableContainer, { component: Paper, className: rewardsStyles.tableContainer, children: _jsxs(Table, { sx: { minWidth: 650 }, "aria-label": 'simple table', className: rewardsStyles.table, children: [_jsx(TableHead, { className: rewardsStyles.tableHeader, children: _jsxs(TableRow, { children: [_jsx(TableCell, { className: rewardsStyles.tableHeaderCell, children: "Date" }), _jsx(TableCell, { className: rewardsStyles.tableHeaderCell, children: "Amount Redeemed" }), _jsx(TableCell, { className: rewardsStyles.tableHeaderCell, children: "Method Used" }), _jsx(TableCell, { className: cx(rewardsStyles.tableHeaderCell, styles.borderRightNone), children: "Status" })] }) }), _jsxs(TableBody, { children: [_jsxs(TableRow, { sx: { '&:last-child td, &:last-child th': { border: 0 } }, children: [_jsx(TableCell, { className: rewardsStyles.tableCell, children: _jsxs(Box, { className: rewardsStyles.tableDateCell, children: [_jsx(Typography, { className: rewardsStyles.transactionDate, children: "Jun 24, 2024" }), _jsx(Typography, { className: rewardsStyles.transactionTime, children: "10:00 am" })] }) }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "$50.00" }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "Wallet Transfer" }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "Completed" })] }), _jsxs(TableRow, { sx: { '&:last-child td, &:last-child th': { border: 0 } }, children: [_jsx(TableCell, { className: rewardsStyles.tableCell, children: _jsxs(Box, { className: rewardsStyles.tableDateCell, children: [_jsx(Typography, { className: rewardsStyles.transactionDate, children: "Jun 24, 2024" }), _jsx(Typography, { className: rewardsStyles.transactionTime, children: "10:00 am" })] }) }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "$50.00" }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "Wallet Transfer" }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "Completed" })] }), _jsxs(TableRow, { sx: { '&:last-child td, &:last-child th': { border: 0 } }, children: [_jsx(TableCell, { className: rewardsStyles.tableCell, children: _jsxs(Box, { className: rewardsStyles.tableDateCell, children: [_jsx(Typography, { className: rewardsStyles.transactionDate, children: "Jun 24, 2024" }), _jsx(Typography, { className: rewardsStyles.transactionTime, children: "10:00 am" })] }) }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "$50.00" }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "Wallet Transfer" }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "Completed" })] }), _jsxs(TableRow, { sx: { '&:last-child td, &:last-child th': { border: 0 } }, children: [_jsx(TableCell, { className: rewardsStyles.tableCell, children: _jsxs(Box, { className: rewardsStyles.tableDateCell, children: [_jsx(Typography, { className: rewardsStyles.transactionDate, children: "Jun 24, 2024" }), _jsx(Typography, { className: rewardsStyles.transactionTime, children: "10:00 am" })] }) }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "$50.00" }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "Wallet Transfer" }), _jsx(TableCell, { className: rewardsStyles.tableCell, children: "Completed" })] })] })] }) }) }), _jsx(PaymentModal, { open: openPaymentModal, onClose: () => setOpenPaymentModal(false), onSubmit: () => {
                    setOpenPaymentModal(false);
                    setOpenConfirmationModal(true);
                } }), _jsx(ConfirmationModal, { open: openConfirmationModal, onClose: () => setOpenConfirmationModal(false), onSubmit: () => {
                    setOpenConfirmationModal(false);
                    setOpenCompletedModal(true);
                } }), _jsx(CompletedModal, { open: openCompletedModal, onClose: () => setOpenCompletedModal(false) })] });
};
export default Rewards;
