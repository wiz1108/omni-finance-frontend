import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import cx from 'classnames';
import styles from '@/styles/common.module.scss';
const CheckBox = ({ checked, label, className, ...otherProps }) => {
    const [on, setOn] = useState(checked);
    const onClick = () => {
        setOn(!on);
    };
    return _jsxs("div", { className: cx(styles.checkBoxLayout, className), onClick: () => onClick(), ...otherProps, children: [_jsx("img", { src: on ? '/assets/icons/checked.png' : '/assets/icons/unchecked.png', alt: 'Not Found' }), label] });
};
export default CheckBox;
