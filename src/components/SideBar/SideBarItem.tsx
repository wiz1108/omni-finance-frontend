import { Box } from '@mui/material'

import styles from '../../styles/common.module.scss'
import { ReactNode } from 'react'

interface SideBarItemProps {
  active?: boolean,
  icon?: ReactNode,
  label: string,
  onClick: () => void
}

const SideBarItem = ({ icon, active, label, onClick }: SideBarItemProps) => {
  return <Box className={`${styles.sideBarItem} ${active ? styles.sideBarItemActive : ''}`} onClick={onClick}>
    {
      <img src={active ? `/assets/icons/${icon}-light.png` : `/assets/icons/${icon}-dark.png`} width={24} height={24} alt='Not Found' />
    }
    {label}
  </Box>
}

export default SideBarItem