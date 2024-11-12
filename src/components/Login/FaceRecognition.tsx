import { useState } from 'react'
import { Link } from 'react-router-dom'
import cx from 'classnames'
import { Paper, Typography, Button, Link as MuiLink, Box } from '@mui/material'

import Tabs from '../common/Tabs'

import faceRecognitionStyles from '../SignUp/index.module.scss'
import styles from '../../styles/common.module.scss'

const FaceRecognition = () => {
  const [tab, setTab] = useState('Biometric')

  const onTabChange = (e: any) => {
    setTab(e.target.innerText)
  };

  return <Paper variant='basePaper'>
    <Paper variant='inputPanel'>
      <Typography variant='authPageHeader' className={styles.mb12}>Login</Typography>
      <Tabs labels={['Password', 'Biometric']} className={styles.mb10} value={tab} onChange={onTabChange} />
      <Box className={styles.containerBetween}>
        <Typography variant='inputLabel' className={styles.mb6}>Face Recognition</Typography>
        <Box className={faceRecognitionStyles.biometricAuthResult}>
          <img src='/assets/icons/error.png' alt='Not Found' width={24} height={24} />
          Face doesn't match
        </Box>
      </Box>
      <Box className={cx(faceRecognitionStyles.biometricContainer, styles.mb10)} sx={{ width: '480px', height: '280px !important' }}>
        <img src='/assets/images/photo-camera.png' alt='Not Found' width={68} height={68} />
        Face Recognition
      </Box>
      <Link to='/login/verification'><Button variant='btnPrimary' className={styles.mb6}>Login</Button></Link>
      <Typography className={styles.textCenter} variant='passiveText'>Don't have an account? <MuiLink href='/signup' className={styles.authLink}>Sign Up</MuiLink></Typography>
    </Paper>
  </Paper>
}

export default FaceRecognition
