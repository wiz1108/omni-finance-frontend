import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import cx from 'classnames';
import { Box, Button, Chip, Typography } from '@mui/material';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Legend, Tooltip, } from 'chart.js';
import { useState } from 'react';
import SelectAmountModal from './SelectAmountModal';
import PaymentModal from '@/components/Dashboard/PaymentModal';
import ConfirmationModal from '@/components/Dashboard/PaymentModal/ConfirmationModal';
import PaymentCompleteModal from '@/components/Dashboard/PaymentModal/PaymentCompleteModal';
import cryptoStyles from './index.module.scss';
import styles from '@/styles/common.module.scss';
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
    return (_jsxs(Box, { className: cx(styles.mb10, styles.bgWhite, styles.p6, styles.borderRadius4), children: [_jsx(Typography, { className: cx(styles.fontBold, styles.mb10, cryptoStyles.cryptoChartTitle), children: "Crypto chart" }), _jsx(Line, { data: data, options: options })] }));
};
const Crypto = () => {
    const [showSelectModal, setShowSelectModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showCompleteModal, setShowCompleteModal] = useState(false);
    return _jsxs(Box, { className: cryptoStyles.cryptoContainer, children: [_jsx(Typography, { className: cryptoStyles.title, children: "Crypto" }), _jsxs(Box, { className: cx(cryptoStyles.coinsContainer, styles.mb7), children: [_jsxs(Box, { className: cryptoStyles.coinsRowContainer, children: [_jsxs(Box, { className: cryptoStyles.coinItemContainer, children: [_jsx("img", { src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1.png', className: styles.mb7, width: 48, height: 48, alt: 'Not Found' }), _jsx(Typography, { className: cryptoStyles.coinName, children: "Bitcoin (BTC)" }), _jsxs(Box, { className: cryptoStyles.priceContainer, children: [_jsx(Typography, { className: cryptoStyles.price, children: "$8,000" }), _jsx(Chip, { className: styles.apr, label: '+7.45% APR' })] }), _jsx(Button, { variant: 'contained', className: cryptoStyles.withdrawButton, onClick: () => setShowSelectModal(true), children: "Withdraw Now" })] }), _jsxs(Box, { className: cryptoStyles.coinItemContainer, children: [_jsx("img", { src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png', className: styles.mb7, width: 48, height: 48, alt: 'Not Found' }), _jsx(Typography, { className: cryptoStyles.coinName, children: "Ethereum (ETH)" }), _jsxs(Box, { className: cryptoStyles.priceContainer, children: [_jsx(Typography, { className: cryptoStyles.price, children: "$2,000" }), _jsx(Chip, { className: styles.apr, label: '+7.45% APR' })] }), _jsx(Button, { variant: 'contained', className: cryptoStyles.withdrawButton, onClick: () => setShowSelectModal(true), children: "Withdraw Now" })] }), _jsxs(Box, { className: cryptoStyles.coinItemContainer, children: [_jsx("img", { src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png', className: styles.mb7, width: 48, height: 48, alt: 'Not Found' }), _jsx(Typography, { className: cryptoStyles.coinName, children: "Tether (USDT)" }), _jsxs(Box, { className: cryptoStyles.priceContainer, children: [_jsx(Typography, { className: cryptoStyles.price, children: "$1" }), _jsx(Chip, { className: styles.apr, label: '+7.45% APR' })] }), _jsx(Button, { variant: 'contained', className: cryptoStyles.withdrawButton, onClick: () => setShowSelectModal(true), children: "Withdraw Now" })] }), _jsxs(Box, { className: cryptoStyles.coinItemContainer, children: [_jsx("img", { src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png', className: styles.mb7, width: 48, height: 48, alt: 'Not Found' }), _jsx(Typography, { className: cryptoStyles.coinName, children: "BNB (BNB)" }), _jsxs(Box, { className: cryptoStyles.priceContainer, children: [_jsx(Typography, { className: cryptoStyles.price, children: "$630" }), _jsx(Chip, { className: styles.apr, label: '+7.45% APR' })] }), _jsx(Button, { variant: 'contained', className: cryptoStyles.withdrawButton, onClick: () => setShowSelectModal(true), children: "Withdraw Now" })] })] }), _jsxs(Box, { className: cryptoStyles.coinsRowContainer, children: [_jsxs(Box, { className: cryptoStyles.coinItemContainer, children: [_jsx("img", { src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/52.png', className: styles.mb7, width: 48, height: 48, alt: 'Not Found' }), _jsx(Typography, { className: cryptoStyles.coinName, children: "Ripple (XRP)" }), _jsxs(Box, { className: cryptoStyles.priceContainer, children: [_jsx(Typography, { className: cryptoStyles.price, children: "$0.69" }), _jsx(Chip, { className: styles.apr, label: '+7.45% APR' })] }), _jsx(Button, { variant: 'contained', className: cryptoStyles.withdrawButton, onClick: () => setShowSelectModal(true), children: "Withdraw Now" })] }), _jsxs(Box, { className: cryptoStyles.coinItemContainer, children: [_jsx("img", { src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1958.png', className: styles.mb7, width: 48, height: 48, alt: 'Not Found' }), _jsx(Typography, { className: cryptoStyles.coinName, children: "Tron (TRX)" }), _jsxs(Box, { className: cryptoStyles.priceContainer, children: [_jsx(Typography, { className: cryptoStyles.price, children: "$0.1801" }), _jsx(Chip, { className: styles.negApr, label: '-7.45% APR' })] }), _jsx(Button, { variant: 'contained', className: cryptoStyles.withdrawButton, onClick: () => setShowSelectModal(true), children: "Withdraw Now" })] }), _jsxs(Box, { className: cryptoStyles.coinItemContainer, children: [_jsx("img", { src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1975.png', className: styles.mb7, width: 48, height: 48, alt: 'Not Found' }), _jsx(Typography, { className: cryptoStyles.coinName, children: "Chainlink (LINK)" }), _jsxs(Box, { className: cryptoStyles.priceContainer, children: [_jsx(Typography, { className: cryptoStyles.price, children: "$13.66" }), _jsx(Chip, { className: styles.negApr, label: '-7.45% APR' })] }), _jsx(Button, { variant: 'contained', className: cryptoStyles.withdrawButton, onClick: () => setShowSelectModal(true), children: "Withdraw Now" })] }), _jsxs(Box, { className: cryptoStyles.coinItemContainer, children: [_jsx("img", { src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/2010.png', className: styles.mb7, width: 48, height: 48, alt: 'Not Found' }), _jsx(Typography, { className: cryptoStyles.coinName, children: "Cardano (ADA)" }), _jsxs(Box, { className: cryptoStyles.priceContainer, children: [_jsx(Typography, { className: cryptoStyles.price, children: "$0.5822" }), _jsx(Chip, { className: styles.negApr, label: '-7.45% APR' })] }), _jsx(Button, { variant: 'contained', className: cryptoStyles.withdrawButton, onClick: () => setShowSelectModal(true), children: "Withdraw Now" })] })] })] }), _jsx(Box, { children: _jsx(CryptoChart, {}) }), _jsx(SelectAmountModal, { open: showSelectModal, onClose: () => setShowSelectModal(false), onSubmit: () => {
                    setShowSelectModal(false);
                    setShowPaymentModal(true);
                } }), _jsx(PaymentModal, { open: showPaymentModal, onClose: () => setShowPaymentModal(false), onSubmit: () => {
                    setShowPaymentModal(false);
                    setShowConfirmModal(true);
                } }), _jsx(ConfirmationModal, { open: showConfirmModal, onClose: () => setShowConfirmModal(false), onSubmit: () => {
                    setShowConfirmModal(false);
                    setShowCompleteModal(true);
                } }), _jsx(PaymentCompleteModal, { open: showCompleteModal, onClose: () => setShowCompleteModal(false) })] });
};
export default Crypto;
