import { Link } from 'react-router-dom';
import { Accordion, AccordionDetails, AccordionSummary, Box } from '@mui/material'
import { styled } from '@mui/material/styles';
import { ExpandMore } from "@mui/icons-material"
import cx from 'classnames'

import styles from '../../styles/common.module.scss'
import sideBarStyles from './index.module.scss'

interface SideBarAccorditionItemProps {
  active?: boolean,
  icon: string,
  label: string,
  labels: Array<string>,
  links?: Array<string>,
  open?: boolean,
  onExpand: (expanded: boolean) => void
}

const CustomAccordionSummary = styled(AccordionSummary)({
  margin: 0,
  minHeight: 0,
  '&.Mui-expanded': {
    margin: 0,
    minHeight: 0,
  },
});

const SideBarAccordionItem = ({ active, icon, label, labels, links, open, onExpand }: SideBarAccorditionItemProps) => {
  return <Accordion className={cx(sideBarStyles.sideBarAccordionItem, styles.borderRadius10, sideBarStyles.accordionBorderNone, sideBarStyles.accordionMarginNone, { [sideBarStyles.sideBarAccordionItemActive]: open })} sx={{
    '&:before': {
      display: 'none'
    }
  }} disableGutters expanded={open} onChange={(_event, expanded) => onExpand(expanded)}>
    <CustomAccordionSummary
      expandIcon={<ExpandMore className={open ? styles.colorWhite : styles.colorBlack} />}
      className={sideBarStyles.sideBarAccordionSummaryWrapper}
      aria-controls="panel1-content"
      id="panel1-header"
    >
      <Box className={sideBarStyles.sideBarAccordionSummary}>
        <img src={open ? `/assets/icons/${icon}-light.png` : `/assets/icons/${icon}-dark.png`} width={24} height={24} alt='Not Found' /> {label}
      </Box>
    </CustomAccordionSummary>
    <AccordionDetails className={sideBarStyles.sideBarDetailsContainer}>
      {
        labels.map((label, index) => <Link to={!!links ? links[index] : '/'} className={sideBarStyles.sideBarLink} key={label}><Box className={sideBarStyles.sideBarAccordionChild}>
          {label}
        </Box></Link>)
      }
    </AccordionDetails>
  </Accordion>
}

export default SideBarAccordionItem