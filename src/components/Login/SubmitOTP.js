import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { Paper, Typography, Box, Chip, Button, TextField } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import styles from '@/styles/common.module.scss';
import authStyles from '@/components/SignUp/index.module.scss';
const SubmitOTP = () => {
    return _jsx(Paper, { className: authStyles.basePaper, children: _jsxs(Paper, { className: authStyles.inputPanel, children: [_jsx(Link, { className: styles.noDecoration, to: '/login', children: _jsxs(Box, { className: `${authStyles.backContainer} ${styles.mb10}`, children: [_jsx(ArrowBackIcon, { className: `${styles.mr2} ${styles.fs20}` }), _jsx(Typography, { className: authStyles.backText, children: "Back" })] }) }), _jsx(Typography, { className: cx(authStyles.authPageHeader, styles.mb7), children: "Submit OTP Code" }), _jsx(Chip, { label: 'We have sent a verification code to your email-demoemail@gmail.com', className: cx(authStyles.warningMsg, styles.mb6, styles.p4) }), _jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb3), children: "Verification Code" }), _jsx(TextField, { placeholder: 'Enter verification code', className: `${styles.inputField} ${styles.mb6}`, variant: 'outlined' }), _jsx(Link, { to: '/login', children: _jsx(Button, { className: cx(styles.primaryButton, styles.mb6), children: "Submit" }) })] }) });
};
export default SubmitOTP;
