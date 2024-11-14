import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Box } from '@mui/material'

import styles from './index.module.scss'

interface SideBarItemProps {
  active?: boolean,
  icon?: ReactNode,
  label: string,
  link?: string,
  onClick: () => void
}

const SideBarItem = ({ icon, active, label, link, onClick }: SideBarItemProps) => {
  return <Link to={link || ''} className={styles.sideBarLink}><Box className={`${styles.sideBarItem} ${active ? styles.sideBarItemActive : ''}`} onClick={onClick}>
    {
      <img src={active ? `/assets/icons/${icon}-light.png` : `/assets/icons/${icon}-dark.png`} width={24} height={24} alt='Not Found' />
    }
    {label}
  </Box></Link>
}

export default SideBarItem