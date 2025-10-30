import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Modal, Typography } from '@mui/material';
import cx from 'classnames';
import modalStyles from './index.module.scss';
import styles from '@/styles/common.module.scss';
const CompleteModal = ({ open, onClose }) => {
    return _jsx(Modal, { open: open, onClose: onClose, "aria-labelledby": 'modal-modal-title', "aria-describedby": 'modal-modal-description', className: modalStyles.modalWrapper, children: _jsx(Box, { className: modalStyles.completeModalContainer, children: _jsxs(Box, { className: cx(modalStyles.completeModalBody), children: [_jsx("img", { src: '/assets/images/Check.png', alt: 'Not Found', className: styles.mb12 }), _jsx(Typography, { className: cx(modalStyles.completeLabel), children: "Apartment Booking Completed" })] }) }) });
};
export default CompleteModal;
