import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import cx from 'classnames';
import { Modal, Typography, Box, Chip, Button } from '@mui/material';
import biometricStyles from './index.module.scss';
import styles from '@/styles/common.module.scss';
import authStyles from '@/components/SignUp/index.module.scss';
const FingerprintModal = ({ open, handleClose }) => {
    return _jsx(Modal, { open: open, onClose: handleClose, "aria-labelledby": 'face-recognition-modal', "aria-describedby": 'face-recognition-description', children: _jsxs(Box, { className: biometricStyles.modalContainer, children: [_jsx(Typography, { className: cx(authStyles.authPageHeader, styles.mb10), children: "Fingerprint Setup" }), _jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb7), children: "Place your finger on the sensor, then lift and repeat to capture all parts of your fingerprint." }), _jsx("div", { className: styles.mb6, style: { width: '208px', height: '224px', backgroundColor: '#F6F6F6' } }), _jsx(Chip, { label: 'Scan successful', className: cx(biometricStyles.biometricSuccess, styles.mb12) }), _jsxs(Box, { className: authStyles.tfaButtonContainer, children: [_jsx(Button, { className: cx(authStyles.lightButton, styles.mb6, styles.w60), children: "Reset" }), _jsx(Button, { className: cx(styles.primaryButton, styles.mb6, styles.w60), children: "Set Up" })] })] }) });
};
export default FingerprintModal;
