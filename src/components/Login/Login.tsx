import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Paper, Typography, Button, Link as MuiLink, TextField, Box } from '@mui/material'
import cx from 'classnames'

import Tabs from '@/components/common/Tabs'

import styles from '@/styles/common.module.scss'
import authStyles from '@/components/SignUp/index.module.scss'

const Login = () => {
  const [tab, setTab] = useState('Password')

  const onTabChange = (e: any) => {
    setTab(e.target.innerText)
  }

  return <Paper className={authStyles.basePaper}>
    <Paper className={authStyles.inputPanel}>
      <Typography className={cx(authStyles.authPageHeader, styles.mb12)}>Login</Typography>
      <Tabs labels={['Password', 'Biometric']} className={styles.mb10} value={tab} onChange={onTabChange} />
      {
        tab === 'Password' ? <>
          <Typography className={cx(authStyles.inputLabel, styles.mb3)}>Email</Typography>
          <TextField placeholder='Write email here' className={cx(authStyles.inputField, styles.mb6)} variant='outlined' />
          <Typography className={cx(authStyles.inputLabel, styles.mb3)}>Password</Typography>
          <TextField placeholder='Write password' type='password' className={cx(authStyles.inputField, styles.mb2)} variant='outlined' />
          <Box className={cx(styles.containerEnd, styles.mb12)}><MuiLink href='/login/forgot-password' className={`${authStyles.authLink} ${styles.textPrimary}`}>Forgot Password ?</MuiLink></Box>
        </> : <Box className={`${styles.containerBetween} ${styles.g6} ${styles.mb12}`}>
          <Box className={`${authStyles.biometricContainer}`}>
            <img src='/assets/images/barcode-scanner.png' alt='Not Found' width={68} height={68} />
            Fingerprint
          </Box>
          <Box className={`${authStyles.biometricContainer}`}>
            <img src='/assets/images/photo-camera.png' alt='Not Found' width={68} height={68} />
            Face Recognition
          </Box>
        </Box>
      }
      <Link to='/login/verification'><Button className={cx(styles.primaryButton, styles.mb6)}>Login</Button></Link>
      <Typography className={cx(authStyles.passiveText, styles.textCenter)}>Don't have an account? <MuiLink href='/signup' className={authStyles.authLink}>Sign Up</MuiLink></Typography>
    </Paper>
  </Paper>
}

export default Login
