import { useState } from 'react'
import cx from 'classnames'
import { Paper, Typography, Button, Link as MuiLink, Box } from '@mui/material'

import Tabs from '@/components/common/Tabs'

import authStyles from '@/components/SignUp/index.module.scss'
import styles from '@/styles/common.module.scss'

const FaceRecognition = () => {
  const [tab, setTab] = useState('Biometric')

  const onTabChange = (e: any) => {
    setTab(e.target.innerText)
  }

  return <Paper className={authStyles.basePaper}>
    <Paper className={authStyles.inputPanel}>
      <Typography className={cx(authStyles.authPageHeader, styles.mb12)}>Login</Typography>
      <Tabs labels={['Password', 'Biometric']} className={styles.mb10} value={tab} onChange={onTabChange} />
      <Box className={styles.containerBetween}>
        <Typography className={cx(authStyles.inputLabel, styles.mb6)}>Face Recognition</Typography>
        <Box className={authStyles.biometricAuthResult}>
          <img src='/assets/icons/error.png' alt='Not Found' width={24} height={24} />
          Face doesn't match
        </Box>
      </Box>
      <Box className={cx(authStyles.biometricContainer, styles.mb10)} sx={{ width: '480px', height: '280px !important' }}>
        <img src='/assets/images/photo-camera.png' alt='Not Found' width={68} height={68} />
        Face Recognition
      </Box>
      <Button className={cx(styles.primaryButton, styles.mb6)}>Login</Button>
      <Typography className={cx(authStyles.passiveText, styles.textCenter)}>Don't have an account? <MuiLink href='/signup' className={styles.authLink}>Sign Up</MuiLink></Typography>
    </Paper>
  </Paper>
}

export default FaceRecognition
