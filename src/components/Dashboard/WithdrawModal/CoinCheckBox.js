import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import dashboardStyles from '@/components/Dashboard/index.module.scss';
import styles from '@/styles/common.module.scss';
const CoinCheckBox = ({ checked, label, image, price }) => {
    return _jsxs("div", { className: dashboardStyles.coinCheckBoxContainer, children: [_jsxs("div", { className: dashboardStyles.coinCheckBoxName, children: [_jsx("img", { src: checked ? '/assets/icons/checked.png' : '/assets/icons/unchecked.png', alt: 'Not Found', className: styles.mr6 }), _jsx("img", { src: image, alt: 'Not Found', className: styles.mr4, width: 36, height: 36 }), label] }), price] });
};
export default CoinCheckBox;
