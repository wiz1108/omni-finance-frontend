import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Badge, Typography } from '@mui/material';
import cx from 'classnames';
import paymentStyles from '@/components/Dashboard/PaymentModal/index.module.scss';
import styles from '@/styles/common.module.scss';
const PaymentCheckBox = ({ checked, name, image }) => {
    return _jsxs("div", { className: paymentStyles.paymentCheckBoxContainer, children: [_jsxs("div", { className: cx(styles.container, styles.alignItemsCenter), children: [_jsx("img", { src: checked ? '/assets/icons/checked.png' : '/assets/icons/unchecked.png', alt: 'Not Found', className: styles.mr6, width: 24, height: 24 }), _jsx("img", { src: image, alt: 'Not Found', className: styles.mr5 }), _jsxs(Box, { className: paymentStyles.labelContainer, children: [_jsx(Typography, { className: paymentStyles.paymentName, children: name }), _jsx(Typography, { className: paymentStyles.expireDate, children: "Exp. date 06/24" })] })] }), _jsx(Badge, { className: paymentStyles.defaultPayment, children: "Default" })] });
};
export default PaymentCheckBox;
