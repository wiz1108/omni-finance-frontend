import { ReactElement, ReactNode } from 'react';
import { useLocation } from 'react-router-dom'
import { Box } from '@mui/material'

import SideBar from './SideBar'

import styles from '../styles/common.module.scss'

interface SideBarWrapperProps {
  children?: ReactNode
}

const SideBarWrapper = ({ children }: SideBarWrapperProps): ReactElement | null => {
  const { pathname } = useLocation()
  return (pathname.startsWith('/login') || pathname.startsWith('/signup')) ? <>{children}</> : <Box className={styles.sideBarWrapper}>
    <SideBar />
    {
      children
    }
  </Box>
}

export default SideBarWrapper