import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Button, IconButton, Modal, Typography } from '@mui/material';
import { Close } from '@mui/icons-material';
import cx from 'classnames';
import CoinCheckBox from './CoinCheckBox';
import dashboardStyles from '../index.module.scss';
import styles from '@/styles/common.module.scss';
const WithdrawModal = ({ open, onClose }) => {
    return _jsx(Modal, { open: open, onClose: onClose, "aria-labelledby": 'modal-modal-title', "aria-describedby": 'modal-modal-description', className: dashboardStyles.modalWrapper, children: _jsxs(Box, { className: dashboardStyles.modalContainer, children: [_jsxs(Box, { className: dashboardStyles.modalHeader, children: [_jsx(Typography, { className: dashboardStyles.selectCaption, children: "Select Asset" }), _jsx(IconButton, { "aria-label": 'close', onClick: () => onClose(), children: _jsx(Close, { sx: { fontSize: '24px', color: '#090914' } }) })] }), _jsxs(Box, { className: cx(dashboardStyles.modalBody, styles.mb10), children: [_jsx(Typography, { className: cx(dashboardStyles.modalCaption, styles.mb6), children: "Select your asset for withdraw" }), _jsx(CoinCheckBox, { image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1.png', label: 'Bitcoin (BTC)', price: '$8,000' }), _jsx(CoinCheckBox, { image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png', label: 'Ethereum (ETH)', price: '$2,000' }), _jsx(CoinCheckBox, { image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png', label: 'Tether (USDT)', price: '$200' }), _jsx(CoinCheckBox, { image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png', label: 'BNB', price: '$200' }), _jsx(CoinCheckBox, { image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/52.png', label: 'Ripple (XRP)', price: '$100' }), _jsx(Button, { variant: 'contained', className: cx(dashboardStyles.modalButton, styles.floatRight), sx: { textDecoration: 'none' }, children: "Next" })] })] }) });
};
export default WithdrawModal;
