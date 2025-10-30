import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Button, IconButton, Link as MuiLink, Modal, TextField, Typography } from '@mui/material';
import { Close } from '@mui/icons-material';
import cx from 'classnames';
import verifyModalStyles from './index.module.scss';
import styles from '@/styles/common.module.scss';
const VerificationModal = ({ open, onClose, onSubmit }) => {
    return _jsx(Modal, { open: open, onClose: onClose, "aria-labelledby": 'modal-modal-title', "aria-describedby": 'modal-modal-description', className: verifyModalStyles.modalWrapper, children: _jsx(Box, { className: verifyModalStyles.modalContainer, children: _jsxs(Box, { className: cx(verifyModalStyles.modalBody), children: [_jsx(Box, { className: cx(verifyModalStyles.topContainer, styles.mb9), children: _jsx(IconButton, { "aria-label": 'close', onClick: () => onClose(), children: _jsx(Close, { sx: { fontSize: '24px', color: '#090914' } }) }) }), _jsx(Typography, { className: cx(verifyModalStyles.title, styles.mb6), children: "Verification" }), _jsx("div", { className: `${verifyModalStyles.sentVerification} ${styles.mb6}`, children: "We have sent a verification code to your email-hermes8527@gmail.com" }), _jsx(Typography, { className: cx(verifyModalStyles.verificationCode, styles.mb3), children: "Verification Code" }), _jsx(TextField, { placeholder: 'Enter verification code', className: cx(styles.roundInput, styles.inputField, styles.mb3), variant: 'outlined' }), _jsx(Box, { className: `${styles.containerEnd} ${styles.mb10}`, children: _jsx(MuiLink, { href: '/login', className: `${verifyModalStyles.resend} ${styles.textPrimary}`, children: "Resend" }) }), _jsx(Button, { className: styles.primaryButton, onClick: () => onSubmit(), children: "Submit" })] }) }) });
};
export default VerificationModal;
