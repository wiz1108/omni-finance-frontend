import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { Paper, Typography, Button, Link as MuiLink, InputAdornment, TextField } from '@mui/material';
import CheckBox from '@/components/common/CheckBox';
import styles from '@/styles/common.module.scss';
import authStyles from '@/components/SignUp/index.module.scss';
const SignUp = () => {
    return _jsx(Paper, { className: authStyles.basePaper, children: _jsxs(Paper, { className: authStyles.inputPanel, children: [_jsx(Typography, { className: cx(authStyles.authPageHeader, styles.mb12), children: "Sign Up" }), _jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb3), children: "Full Name" }), _jsx(TextField, { placeholder: 'Write name here', variant: 'outlined', className: cx(authStyles.inputField, styles.mb6) }), _jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb3), children: "Email" }), _jsx(TextField, { placeholder: 'Write email here', className: cx(authStyles.inputField, styles.mb2), variant: 'outlined' }), _jsx(CheckBox, { label: "We'll send a verification code to your email address", className: styles.mb6 }), _jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb3), children: "Phone Number" }), _jsx(TextField, { placeholder: 'Write phone no here', className: cx(authStyles.inputField, styles.mb2), variant: 'outlined' }), _jsx(CheckBox, { label: "We'll send a verification code to your phone number", className: styles.mb6 }), _jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb3), children: "Password" }), _jsx(TextField, { placeholder: 'Write password', type: 'password', className: cx(authStyles.inputField, styles.mb6), slotProps: {
                        input: {
                            endAdornment: (_jsx(InputAdornment, { position: 'end', children: _jsx("img", { src: '/assets/icons/okay.png', alt: 'Not Found' }) })),
                        },
                    }, variant: 'outlined' }), _jsx(Typography, { className: cx(authStyles.inputLabel, styles.mb3), children: "Confirm Password" }), _jsx(TextField, { placeholder: 'Write password', type: 'password', className: cx(authStyles.inputField, styles.mb10), slotProps: {
                        input: {
                            endAdornment: (_jsx(InputAdornment, { position: 'end', children: _jsx("img", { src: '/assets/icons/okay.png', alt: "Not Found" }) })),
                        },
                    }, variant: 'outlined' }), _jsx(Link, { to: '/signup/verification', children: _jsx(Button, { className: cx(styles.primaryButton, styles.mb6), children: "Continue" }) }), _jsxs(Typography, { className: cx(authStyles.passiveText, styles.textCenter), children: ["Already have an account? ", _jsx(MuiLink, { href: '/login', className: authStyles.authLink, children: "Login" })] })] }) });
};
export default SignUp;
