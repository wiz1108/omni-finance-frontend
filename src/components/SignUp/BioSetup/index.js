import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { Paper, Typography, Box, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FaceRecognitionModal from './FaceRecognitionModal';
import FingerprintModal from './FingerprintModal';
import PrimarySwitch from '@/components/common/Switch';
import styles from '@/styles/common.module.scss';
import authStyles from '@/components/SignUp/index.module.scss';
const BioSetup = () => {
    const [openFaceModal, setOpenFaceModal] = useState(false);
    const [openFingerprintModal, setOpenFingerprintModal] = useState(false);
    return _jsx(Paper, { className: authStyles.basePaper, children: _jsxs(Paper, { className: authStyles.inputPanel, children: [_jsxs(Box, { className: cx(styles.containerBetween, styles.mb10), children: [_jsx(Link, { className: styles.noDecoration, to: '/signup/2fa', children: _jsxs(Box, { className: authStyles.backContainer, children: [_jsx(ArrowBackIcon, { className: cx(styles.mr2, styles.fs20) }), _jsx(Typography, { className: authStyles.backText, children: "Back" })] }) }), _jsx(Typography, { className: authStyles.skipText, children: "Skip" })] }), _jsx(Typography, { className: cx(authStyles.authPageHeader, styles.mb12), children: "Biometric/Face Recognition Setup" }), _jsx(Typography, { className: cx(authStyles.authNote, styles.mb8), children: "Choose option for biometric authentication." }), _jsx(Typography, { className: cx(authStyles.tfaLabel, styles.mb4), children: "Fingerprint Setup" }), _jsxs(Box, { className: cx(authStyles.tfaContainerBetween, styles.mb10), children: [_jsx(Typography, { className: authStyles.tfaDescription, children: "Allow your fingerprint sensor for Biometric authentication." }), _jsx(PrimarySwitch, { checked: openFaceModal, onChange: () => setOpenFaceModal(true) })] }), _jsx(Typography, { className: cx(authStyles.tfaLabel, styles.mb4), children: "Face Recognition Setup" }), _jsxs(Box, { className: cx(authStyles.tfaContainerBetween, styles.mb10), children: [_jsx(Typography, { className: authStyles.tfaDescription, children: "Allow your camera to login with Biometric authentication." }), _jsx(PrimarySwitch, { checked: openFingerprintModal, onChange: () => setOpenFingerprintModal(true) })] }), _jsx(Link, { to: '/signup/account-complete', children: _jsx(Button, { className: cx(styles.primaryButton, styles.mb6), children: "Set Up" }) }), _jsx(FaceRecognitionModal, { open: openFaceModal, handleClose: () => setOpenFaceModal(false) }), _jsx(FingerprintModal, { open: openFingerprintModal, handleClose: () => setOpenFingerprintModal(false) })] }) });
};
export default BioSetup;
