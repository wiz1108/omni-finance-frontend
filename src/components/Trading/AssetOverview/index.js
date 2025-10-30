import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Box, Button, Chip, Divider, IconButton, InputAdornment, TextField, Typography } from '@mui/material';
import { AddCircleOutline, RemoveCircleOutline } from '@mui/icons-material';
import cx from 'classnames';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Legend, Tooltip, } from 'chart.js';
import VerificationModal from './VerificationModal';
import ConfirmationModal from './ConfirmationModal';
import CompletedModal from './CompletedModal';
import assetsStyles from './index.module.scss';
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
    return (_jsxs(Box, { className: cx(styles.mb10, styles.bgWhite, styles.p6, styles.borderRadius4), children: [_jsx(Typography, { className: cx(styles.fontBold, styles.mb10, assetsStyles.cryptoChartTitle), children: "Crypto chart" }), _jsx(Line, { data: data, options: options })] }));
};
const AssetOverview = () => {
    const [showVerifyModal, setShowVerifyModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showCompletedModal, setShowCompletedModal] = useState(false);
    return _jsxs(Box, { className: assetsStyles.assetOverviewContainer, children: [_jsx(Typography, { className: cx(assetsStyles.assetOverviewTitle, styles.mb7), children: "Asset Overview" }), _jsxs(Box, { className: assetsStyles.panelsContainer, children: [_jsxs(Box, { className: assetsStyles.leftPanel, children: [_jsxs(Box, { className: cx(assetsStyles.cryptoValuePanel, styles.mb7), children: [_jsx(Typography, { className: assetsStyles.totalCryptoValue, children: "Total Crypto Value" }), _jsx(Divider, { orientation: 'horizontal', flexItem: true, className: cx(assetsStyles.cryptoValueDivider, styles.mb7) }), _jsxs(Box, { className: cx(assetsStyles.cryptoValuePricePanel, styles.mb12), children: [_jsx(Typography, { className: assetsStyles.cryptoValuePrice, children: "$10,500" }), _jsx(Chip, { className: styles.apr, label: '+7.45% APR' })] }), _jsxs(Box, { className: assetsStyles.coinList, children: [_jsx("img", { src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1.png', width: 44, height: 44, alt: 'Not Found' }), _jsx("img", { className: styles.mlm3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png', width: 44, height: 44, alt: 'Not Found' }), _jsx("img", { className: styles.mlm3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png', width: 44, height: 44, alt: 'Not Found' }), _jsx("img", { className: styles.mlm3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png', width: 44, height: 44, alt: 'Not Found' })] })] }), _jsxs(Box, { className: cx(assetsStyles.assetList, styles.mb4), children: [_jsx(Typography, { className: cx(assetsStyles.assetListLabel, styles.mb5), children: "List of Assets" }), _jsxs(Box, { className: cx(assetsStyles.coinItem, assetsStyles.coinBorderBottom), children: [_jsxs(Box, { className: assetsStyles.coinInfo, children: [_jsx("img", { className: styles.mr3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1.png', width: 40, height: 40, alt: 'Not Found' }), _jsxs(Box, { className: assetsStyles.coinName, children: [_jsx(Typography, { className: assetsStyles.coinSymbol, children: "BTC" }), _jsx(Typography, { className: assetsStyles.coinPrice, children: "$8,000.00" })] })] }), _jsx(Typography, { className: assetsStyles.coinAmount, children: "1.08005000" })] }), _jsxs(Box, { className: cx(assetsStyles.coinItem, assetsStyles.coinBorderBottom), children: [_jsxs(Box, { className: assetsStyles.coinInfo, children: [_jsx("img", { className: styles.mr3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png', width: 40, height: 40, alt: 'Not Found' }), _jsxs(Box, { className: assetsStyles.coinName, children: [_jsx(Typography, { className: assetsStyles.coinSymbol, children: "ETH" }), _jsx(Typography, { className: assetsStyles.coinPrice, children: "$2,000.00" })] })] }), _jsx(Typography, { className: assetsStyles.coinAmount, children: "1.08005000" })] }), _jsxs(Box, { className: cx(assetsStyles.coinItem, assetsStyles.coinBorderBottom), children: [_jsxs(Box, { className: assetsStyles.coinInfo, children: [_jsx("img", { className: styles.mr3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png', width: 40, height: 40, alt: 'Not Found' }), _jsxs(Box, { className: assetsStyles.coinName, children: [_jsx(Typography, { className: assetsStyles.coinSymbol, children: "BNB" }), _jsx(Typography, { className: assetsStyles.coinPrice, children: "$200.00" })] })] }), _jsx(Typography, { className: assetsStyles.coinAmount, children: "1.08005000" })] }), _jsxs(Box, { className: cx(assetsStyles.coinItem, assetsStyles.coinBorderBottom), children: [_jsxs(Box, { className: assetsStyles.coinInfo, children: [_jsx("img", { className: styles.mr3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png', width: 40, height: 40, alt: 'Not Found' }), _jsxs(Box, { className: assetsStyles.coinName, children: [_jsx(Typography, { className: assetsStyles.coinSymbol, children: "USDT" }), _jsx(Typography, { className: assetsStyles.coinPrice, children: "$1.00" })] })] }), _jsx(Typography, { className: assetsStyles.coinAmount, children: "1.08005000" })] }), _jsxs(Box, { className: assetsStyles.coinItem, children: [_jsxs(Box, { className: assetsStyles.coinInfo, children: [_jsx("img", { className: styles.mr3, src: 'https://s2.coinmarketcap.com/static/img/coins/64x64/52.png', width: 40, height: 40, alt: 'Not Found' }), _jsxs(Box, { className: assetsStyles.coinName, children: [_jsx(Typography, { className: assetsStyles.coinSymbol, children: "XRP" }), _jsx(Typography, { className: assetsStyles.coinPrice, children: "$100.00" })] })] }), _jsx(Typography, { className: assetsStyles.coinAmount, children: "1.08005000" })] })] }), _jsx(Button, { className: assetsStyles.addMoreButton, children: "+ Add More" })] }), _jsxs(Box, { className: assetsStyles.rightPanel, children: [_jsx(Box, { children: _jsx(CryptoChart, {}) }), _jsxs(Box, { className: assetsStyles.tradeActionPanelGroup, children: [_jsxs(Box, { className: assetsStyles.tradeActionPanel, children: [_jsx(Typography, { className: assetsStyles.tradeActionTitle, children: "Buy LTC/BTC" }), _jsxs(Box, { className: assetsStyles.tradeFieldGroup, children: [_jsxs(Box, { className: assetsStyles.tradeField, children: [_jsx(Typography, { className: cx(assetsStyles.tradeFieldName, styles.mb3), children: "Price" }), _jsx(TextField, { placeholder: '0.00', type: 'number', className: `${assetsStyles.tradeActionInput} ${styles.mb6}`, slotProps: {
                                                                    input: {
                                                                        endAdornment: (_jsx(InputAdornment, { position: 'end', children: _jsxs(Box, { className: assetsStyles.plusMinusIconGroup, children: [_jsx(IconButton, { "aria-label": 'minus', children: _jsx(RemoveCircleOutline, { sx: { fontSize: '20px', color: '#53535B' } }) }), _jsx(IconButton, { "aria-label": 'plus', children: _jsx(AddCircleOutline, { sx: { fontSize: '20px', color: '#53535B' } }) })] }) })),
                                                                    },
                                                                }, variant: 'outlined' })] }), _jsxs(Box, { className: assetsStyles.tradeField, children: [_jsx(Typography, { className: cx(assetsStyles.tradeFieldName, styles.mb3), children: "Amount" }), _jsx(TextField, { placeholder: '0.00', type: 'number', className: `${assetsStyles.tradeActionInput} ${styles.mb6}`, slotProps: {
                                                                    input: {
                                                                        endAdornment: (_jsx(InputAdornment, { position: 'end', children: _jsxs(Box, { className: assetsStyles.plusMinusIconGroup, children: [_jsx(IconButton, { "aria-label": 'minus', children: _jsx(RemoveCircleOutline, { sx: { fontSize: '20px', color: '#53535B' } }) }), _jsx(IconButton, { "aria-label": 'plus', children: _jsx(AddCircleOutline, { sx: { fontSize: '20px', color: '#53535B' } }) })] }) })),
                                                                    },
                                                                }, variant: 'outlined' })] })] }), _jsx(Button, { className: assetsStyles.tradeActionButton, onClick: () => setShowVerifyModal(true), children: "Buy" })] }), _jsxs(Box, { className: assetsStyles.tradeActionPanel, children: [_jsx(Typography, { className: assetsStyles.tradeActionTitle, children: "Sell LTC/BTC" }), _jsxs(Box, { className: assetsStyles.tradeFieldGroup, children: [_jsxs(Box, { className: assetsStyles.tradeField, children: [_jsx(Typography, { className: cx(assetsStyles.tradeFieldName, styles.mb3), children: "Price" }), _jsx(TextField, { placeholder: '0.00', type: 'number', className: `${assetsStyles.tradeActionInput} ${styles.mb6}`, slotProps: {
                                                                    input: {
                                                                        endAdornment: (_jsx(InputAdornment, { position: 'end', children: _jsxs(Box, { className: assetsStyles.plusMinusIconGroup, children: [_jsx(IconButton, { "aria-label": 'minus', children: _jsx(RemoveCircleOutline, { sx: { fontSize: '20px', color: '#53535B' } }) }), _jsx(IconButton, { "aria-label": 'plus', children: _jsx(AddCircleOutline, { sx: { fontSize: '20px', color: '#53535B' } }) })] }) })),
                                                                    },
                                                                }, variant: 'outlined' })] }), _jsxs(Box, { className: assetsStyles.tradeField, children: [_jsx(Typography, { className: cx(assetsStyles.tradeFieldName, styles.mb3), children: "Amount" }), _jsx(TextField, { placeholder: '0.00', type: 'number', className: `${assetsStyles.tradeActionInput} ${styles.mb6}`, slotProps: {
                                                                    input: {
                                                                        endAdornment: (_jsx(InputAdornment, { position: 'end', children: _jsxs(Box, { className: assetsStyles.plusMinusIconGroup, children: [_jsx(IconButton, { "aria-label": 'minus', children: _jsx(RemoveCircleOutline, { sx: { fontSize: '20px', color: '#53535B' } }) }), _jsx(IconButton, { "aria-label": 'plus', children: _jsx(AddCircleOutline, { sx: { fontSize: '20px', color: '#53535B' } }) })] }) })),
                                                                    },
                                                                }, variant: 'outlined' })] })] }), _jsx(Button, { className: assetsStyles.tradeActionButton, onClick: () => setShowVerifyModal(true), children: "Sell" })] })] })] })] }), _jsx(VerificationModal, { open: showVerifyModal, onClose: () => setShowVerifyModal(false), onSubmit: () => {
                    setShowVerifyModal(false);
                    setShowConfirmModal(true);
                } }), _jsx(ConfirmationModal, { open: showConfirmModal, onClose: () => setShowConfirmModal(false), onSubmit: () => {
                    setShowConfirmModal(false);
                    setShowCompletedModal(true);
                } }), _jsx(CompletedModal, { open: showCompletedModal, onClose: () => setShowCompletedModal(false) })] });
};
export default AssetOverview;
