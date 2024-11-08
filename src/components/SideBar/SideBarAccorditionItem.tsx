import { Accordion, AccordionDetails, AccordionSummary, Box } from '@mui/material'
import { styled } from '@mui/material/styles';
import { ExpandMore } from "@mui/icons-material"
import cx from 'classnames'

import styles from '../../styles/common.module.scss'

interface SideBarAccorditionItemProps {
  active?: boolean,
  icon: string,
  label: string,
  labels: Array<string>,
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

const SideBarAccordionItem = ({ active, icon, label, labels, open, onExpand }: SideBarAccorditionItemProps) => {
  return <Accordion className={cx(styles.sideBarAccordionItem, styles.borderRadius10, styles.accordionBorderNone, styles.accordionMarginNone, { [styles.sideBarAccordionItemActive]: open })} sx={{
    '&:before': {
      display: 'none'
    }
  }} disableGutters defaultExpanded={open} onChange={(_event, expanded) => onExpand(expanded)}>
    <CustomAccordionSummary
      expandIcon={<ExpandMore className={open ? styles.colorWhite : styles.colorBlack} />}
      className={styles.sideBarAccordionSummaryWrapper}
      aria-controls="panel1-content"
      id="panel1-header"
    >
      <Box className={styles.sideBarAccordionSummary}>
        <img src={open ? `/assets/icons/${icon}-light.png` : `/assets/icons/${icon}-dark.png`} width={24} height={24} alt='Not Found' /> {label}
      </Box>
    </CustomAccordionSummary>
    <AccordionDetails className={styles.sideBarDetailsContainer}>
      {
        labels.map(label => <Box className={styles.sideBarAccordionChild} key={label}>
          {label}
        </Box>)
      }
    </AccordionDetails>
  </Accordion>
}

export default SideBarAccordionItem