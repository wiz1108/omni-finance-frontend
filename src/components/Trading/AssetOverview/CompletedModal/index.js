import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Button, Modal, Typography } from '@mui/material';
import cx from 'classnames';
import completedModalStyles from './index.module.scss';
import styles from '@/styles/common.module.scss';
const CompletedModal = ({ open, onClose }) => {
    return _jsx(Modal, { open: open, onClose: onClose, "aria-labelledby": 'modal-modal-title', "aria-describedby": 'modal-modal-description', className: completedModalStyles.modalWrapper, children: _jsx(Box, { className: completedModalStyles.modalContainer, children: _jsxs(Box, { className: cx(completedModalStyles.modalBody), children: [_jsx("img", { src: '/assets/images/Check.png', alt: 'Not Found', className: styles.mb4, width: 64, height: 64 }), _jsx(Typography, { className: completedModalStyles.label, children: "Trade Completed" }), _jsx(Button, { variant: 'contained', onClick: () => onClose(), className: completedModalStyles.viewInvoiceButton, children: "View Invoice" })] }) }) });
};
export default CompletedModal;
