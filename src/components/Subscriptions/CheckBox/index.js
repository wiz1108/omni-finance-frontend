import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Typography } from '@mui/material';
import checkBoxStyles from './index.module.scss';
const CheckBox = ({ label, checked }) => _jsxs(Box, { className: checkBoxStyles.container, children: [_jsx("img", { src: checked ? '/assets/icons/tick-square.png' : '/assets/icons/no-tick-square.png', alt: 'Not Found' }), _jsx(Typography, { className: checkBoxStyles.label, children: label })] });
export default CheckBox;
