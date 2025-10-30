import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { Accordion, AccordionDetails, AccordionSummary, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import { ExpandMore } from '@mui/icons-material';
import cx from 'classnames';
import styles from '@/styles/common.module.scss';
import sideBarStyles from './index.module.scss';
const CustomAccordionSummary = styled(AccordionSummary)({
    margin: 0,
    minHeight: 0,
    '&.Mui-expanded': {
        margin: 0,
        minHeight: 0,
    },
});
const SideBarAccordionItem = ({ icon, label, labels, links, open, onExpand }) => {
    return _jsxs(Accordion, { className: cx(sideBarStyles.sideBarAccordionItem, styles.borderRadius10, sideBarStyles.accordionBorderNone, sideBarStyles.accordionMarginNone, { [sideBarStyles.sideBarAccordionItemActive]: open }), sx: {
            '&:before': {
                display: 'none'
            }
        }, disableGutters: true, expanded: open, onChange: (_event, expanded) => onExpand(expanded), children: [_jsx(CustomAccordionSummary, { expandIcon: _jsx(ExpandMore, { className: open ? styles.colorWhite : styles.colorBlack }), className: sideBarStyles.sideBarAccordionSummaryWrapper, "aria-controls": 'panel1-content', id: 'panel1-header', children: _jsxs(Box, { className: sideBarStyles.sideBarAccordionSummary, children: [_jsx("img", { src: open ? `/assets/icons/${icon}-light.png` : `/assets/icons/${icon}-dark.png`, width: 24, height: 24, alt: 'Not Found' }), " ", label] }) }), _jsx(AccordionDetails, { className: sideBarStyles.sideBarDetailsContainer, children: labels.map((label, index) => _jsx(Link, { to: !!links ? links[index] : '/', className: sideBarStyles.sideBarLink, children: _jsx(Box, { className: sideBarStyles.sideBarAccordionChild, children: label }) }, label)) })] });
};
export default SideBarAccordionItem;
