import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Box, Button, Typography, Chip } from '@mui/material';
import cx from 'classnames';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Legend, Tooltip, } from 'chart.js';
import WithdrawModal from './WithdrawModal';
import PaymentModal from './PaymentModal';
import ConfirmationModal from './PaymentModal/ConfirmationModal';
import PaymentCompleteModal from './PaymentModal/PaymentCompleteModal';
import styles from '@/styles/common.module.scss';
import dashboardStyles from './index.module.scss';
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Legend, Tooltip);
const CryptoChart = () => {
    const data = {
        labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'],
        datasets: [
            {
                label: 'Bitcoin (BTC)',
                data: [1000, 2000, 3000, 4000, 5000, 7000, 6000, 8000, 9000, 8000],
                borderColor: '#FFA500',
                backgroundColor: 'rgba(255, 165, 0, 0.2)',
                tension: 0.4,
                borderWidth: 2,
                pointRadius: 3,
            },
            {
                label: 'Ethereum (ETH)',
                data: [800, 1200, 2000, 3000, 4000, 6000, 7000, 5000, 3000, 2000],
                borderColor: '#0000FF',
                backgroundColor: 'rgba(0, 0, 255, 0.2)',
                tension: 0.4,
                borderWidth: 2,
                pointRadius: 3,
            },
            {
                label: 'Others',
                data: [500, 600, 700, 800, 900, 1100, 1000, 900, 700, 500],
                borderColor: '#008000',
                backgroundColor: 'rgba(0, 128, 0, 0.2)',
                tension: 0.4,
                borderWidth: 2,
                pointRadius: 3,
            },
        ],
    };
    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: true,
                labels: {
                    usePointStyle: true,
                },
            },
            tooltip: {
                enabled: true,
            },
        },
        scales: {
            y: {
                grid: {
                    drawBorder: false,
                    color: '#f0f0f0',
                },
                ticks: {
                    stepSize: 1000,
                    callback: (value) => `$${value.toLocaleString()}`,
                },
            },
            x: {
                grid: {
                    drawBorder: false,
                    display: false,
                },
            },
        },
    };
    return (_jsxs(Box, { className: cx(styles.mb10, styles.bgWhite, styles.p6, styles.borderRadius4), children: [_jsx(Typography, { className: cx(styles.fontBold, styles.mb10, dashboardStyles.cryptoChartTitle), children: "Crypto chart" }), _jsx(Line, { data: data, options: options })] }));
};
const Dashboard = () => {
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const [showPaymentCompleteModal, setShowPaymentCompleteModal] = useState(false);
    const submitPayment = () => {
        setShowPaymentModal(false);
        setShowConfirmationModal(true);
    };
    const confirmPayment = () => {
        setShowConfirmationModal(false);
        setShowPaymentCompleteModal(true);
    };
    return _jsxs(Box, { className: cx(dashboardStyles.dashboardContainer, styles.mb7), children: [_jsxs(Box, { className: dashboardStyles.favoritesTitleContainer, children: [_jsx(Typography, { className: dashboardStyles.pageHeader, children: "My Favorites" }), _jsx(Button, { variant: 'contained', className: dashboardStyles.addFavoritesButton, children: "Add Favorites" })] }), _jsxs(Box, { className: dashboardStyles.favoritesContainer, children: [_jsxs(Box, { className: dashboardStyles.favorite, children: [_jsx("img", { src: '/assets/images/utilities/electricity.png', className: dashboardStyles.favoriteImg }), _jsx(Typography, { className: dashboardStyles.favoritesLabel, children: "Electricity" }), _jsx("img", { src: '/assets/images/heart.png', width: 24, height: 24, className: dashboardStyles.heartImg })] }), _jsxs(Box, { className: dashboardStyles.favorite, children: [_jsx("img", { src: '/assets/images/utilities/gas.png', className: dashboardStyles.favoriteImg }), _jsx(Typography, { className: dashboardStyles.favoritesLabel, children: "Gas" }), _jsx("img", { src: '/assets/images/heart.png', width: 24, height: 24, className: dashboardStyles.heartImg })] }), _jsxs(Box, { className: dashboardStyles.favorite, children: [_jsx("img", { src: '/assets/images/utilities/water.png', className: dashboardStyles.favoriteImg }), _jsx(Typography, { className: dashboardStyles.favoritesLabel, children: "Water" }), _jsx("img", { src: '/assets/images/heart.png', width: 24, height: 24, className: dashboardStyles.heartImg })] }), _jsxs(Box, { className: dashboardStyles.favorite, children: [_jsx("img", { src: '/assets/images/utilities/internet.png', className: dashboardStyles.favoriteImg }), _jsx(Typography, { className: dashboardStyles.favoritesLabel, children: "Internet" }), _jsx("img", { src: '/assets/images/heart.png', width: 24, height: 24, className: dashboardStyles.heartImg })] }), _jsxs(Box, { className: dashboardStyles.favorite, children: [_jsx("img", { src: '/assets/images/utilities/telephone.png', className: dashboardStyles.favoriteImg }), _jsx(Typography, { className: dashboardStyles.favoritesLabel, children: "Telephone" }), _jsx("img", { src: '/assets/images/heart.png', width: 24, height: 24, className: dashboardStyles.heartImg })] })] }), _jsx(Box, { className: styles.mb7, children: _jsx(Typography, { className: dashboardStyles.pageHeader, children: "Portfolio Overview" }) }), _jsxs(Box, { className: cx(dashboardStyles.assetInfo, styles.mb10), children: [_jsxs(Box, { className: cx(dashboardStyles.totalCryptoValue, styles.flexGrow2), children: [_jsxs(Box, { className: cx(styles.justifyContentBetween, styles.alignItemsCenter), children: [_jsx(Typography, { className: dashboardStyles.totalCryptoValueLabel, children: "Total Crypto Value" }), _jsx(Chip, { className: styles.apr, label: '+7.45% APR' })] }), _jsxs(Box, { className: cx(styles.justifyContentBetween, styles.alignItemsCenter), children: [_jsx(Typography, { className: dashboardStyles.totalValueNumber, children: "$10,500" }), _jsxs(Box, { className: dashboardStyles.coinList, children: [_jsx("img", { className: styles.mlm3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1.png', width: 56, height: 56, alt: 'Not Found' }), _jsx("img", { className: styles.mlm3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png', width: 56, height: 56, alt: 'Not Found' }), _jsx("img", { className: styles.mlm3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png', width: 56, height: 56, alt: 'Not Found' }), _jsx("img", { className: styles.mlm3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png', width: 56, height: 56, alt: 'Not Found' })] })] })] }), _jsxs(Box, { className: cx(dashboardStyles.totalCryptoValue, styles.flexGrow1), children: [_jsx("img", { className: styles.mb6, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1.png', width: 56, height: 56, alt: 'Not Found' }), _jsx(Typography, { className: cx(dashboardStyles.weakCoinName, styles.mb2), children: "Bitcoin (BTC)" }), _jsxs(Box, { className: cx(styles.justifyContentBetween, styles.alignItemsCenter), children: [_jsx(Typography, { className: dashboardStyles.coinPrice, children: "$8,000" }), _jsx(Chip, { className: styles.apr, label: '+7.45% APR' })] })] }), _jsxs(Box, { className: cx(dashboardStyles.totalCryptoValue, styles.flexGrow1), children: [_jsx("img", { className: styles.mb6, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png', width: 56, height: 56, alt: 'Not Found' }), _jsx(Typography, { className: cx(dashboardStyles.weakCoinName, styles.mb2), children: "Ethereum (ETH)" }), _jsxs(Box, { className: cx(styles.justifyContentBetween, styles.alignItemsCenter), children: [_jsx(Typography, { className: dashboardStyles.coinPrice, children: "$2,000" }), _jsx(Chip, { className: styles.apr, label: '+7.45% APR' })] })] }), _jsxs(Box, { className: cx(dashboardStyles.totalCryptoValue, styles.flexGrow1), children: [_jsxs(Box, { className: cx(dashboardStyles.coinList, styles.mb6), children: [_jsx("img", { src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1.png', width: 56, height: 56, alt: 'Not Found' }), _jsx("img", { className: styles.mlm3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png', width: 56, height: 56, alt: 'Not Found' }), _jsx("img", { className: styles.mlm3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png', width: 56, height: 56, alt: 'Not Found' }), _jsx("img", { className: styles.mlm3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png', width: 56, height: 56, alt: 'Not Found' })] }), _jsx(Typography, { className: cx(dashboardStyles.weakCoinName, styles.mb2), children: "Other Altcoins" }), _jsx(Typography, { className: dashboardStyles.coinPrice, children: "$500" })] })] }), _jsx(CryptoChart, {}), _jsx(Box, { className: styles.mb7, children: _jsx(Typography, { className: cx(dashboardStyles.pageHeader, styles.mb7), children: "Key Sections" }) }), _jsxs(Box, { className: dashboardStyles.keySectionsContainer, children: [_jsxs(Box, { className: dashboardStyles.keySection, children: [_jsxs(Box, { className: styles.innerSection, children: [_jsx("img", { className: styles.mb6, src: '/assets/images/chart.png', alt: 'Not Found', width: 80, height: 80 }), _jsx(Typography, { className: cx(dashboardStyles.keySectionTitle, styles.mb3), children: "Trading" }), _jsx(Typography, { className: cx(dashboardStyles.keySectionDescription, styles.mb7), children: "Buy, sell, or exchange assets with ease" })] }), _jsx(Button, { className: dashboardStyles.keySectionAction, onClick: () => setShowWithdrawModal(true), children: "Start Trading" })] }), _jsxs(Box, { className: dashboardStyles.keySection, children: [_jsx("img", { className: styles.mb6, src: '/assets/images/dollar.png', alt: 'Not Found', width: 80, height: 80 }), _jsx(Typography, { className: cx(dashboardStyles.keySectionTitle, styles.mb3), children: "Withdraw Funds" }), _jsx(Typography, { className: cx(dashboardStyles.keySectionDescription, styles.mb7), children: "Easily transfer your funds to your bank account or wallet" }), _jsx(Button, { className: dashboardStyles.keySectionAction, children: "Withdraw Now" })] }), _jsxs(Box, { className: dashboardStyles.keySection, children: [_jsx("img", { className: styles.mb6, src: '/assets/images/wallet.png', alt: 'Not Found', width: 80, height: 80 }), _jsx(Typography, { className: cx(dashboardStyles.keySectionTitle, styles.mb3), children: "Payments" }), _jsx(Typography, { className: cx(dashboardStyles.keySectionDescription, styles.mb7), children: "Pay bills, transfer money, or make purchases" }), _jsx(Button, { className: dashboardStyles.keySectionAction, onClick: () => setShowPaymentModal(true), children: "Make a Payment" })] }), _jsxs(Box, { className: dashboardStyles.keySection, children: [_jsx("img", { className: styles.mb6, src: '/assets/images/calendar.png', alt: 'Not Found', width: 80, height: 80 }), _jsx(Typography, { className: cx(dashboardStyles.keySectionTitle, styles.mb3), children: "Book a Service" }), _jsx(Typography, { className: cx(dashboardStyles.keySectionDescription, styles.mb7), children: "Schedule flights, hotels, and other services quickly" }), _jsx(Button, { className: dashboardStyles.keySectionAction, children: "Book Now" })] })] }), _jsx(WithdrawModal, { open: showWithdrawModal, onClose: () => setShowWithdrawModal(false) }), _jsx(PaymentModal, { open: showPaymentModal, onClose: () => setShowPaymentModal(false), onSubmit: submitPayment }), _jsx(ConfirmationModal, { open: showConfirmationModal, onClose: () => setShowConfirmationModal(false), onSubmit: confirmPayment }), _jsx(PaymentCompleteModal, { open: showPaymentCompleteModal, onClose: () => setShowPaymentCompleteModal(false) })] });
};
export default Dashboard;
