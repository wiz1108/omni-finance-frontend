import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Paper, Typography, Box, Button } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import PrimarySwitch from '../../common/Switch'
import FaceRecognitionModal from './FaceRecognitionModal'
import FingerprintModal from './FingerprintModal'

import styles from '../../../styles/common.module.scss'
import authStyles from '../../SignUp/index.module.scss'

const BioSetup = () => {
  const [openFaceModal, setOpenFaceModal] = useState(false)
  const [openFingerprintModal, setOpenFingerprintModal] = useState(false)

  return <Paper variant='basePaper'>
    <Paper variant='inputPanel'>
      <Box className={`${styles.containerBetween} ${styles.mb10}`}>
        <Link className={styles.noDecoration} to='/signup/2fa'>
          <Box className={authStyles.backContainer}>
            <ArrowBackIcon className={`${styles.mr2} ${styles.fs20}`} />
            <Typography variant='backText'>Back</Typography>
          </Box>
        </Link>
        <Typography variant='skipText'>Skip</Typography>
      </Box>
      <Typography variant='authPageHeader' className={styles.mb12}>Biometric/Face Recognition Setup</Typography>
      <Typography variant='authNote' className={styles.mb8}>Choose option for biometric authentication.</Typography>
      <Typography variant='tfaLabel' className={styles.mb4}>Fingerprint Setup</Typography>
      <Box className={`${authStyles.tfaContainerBetween} ${styles.mb10}`}>
        <Typography variant='tfaDescription'>Allow your fingerprint sensor for Biometric authentication.</Typography>
        <PrimarySwitch checked={openFaceModal} onChange={() => setOpenFaceModal(true)} />
      </Box>
      <Typography variant='tfaLabel' className={styles.mb4}>Face Recognition Setup</Typography>
      <Box className={`${authStyles.tfaContainerBetween} ${styles.mb10}`}>
        <Typography variant='tfaDescription'>Allow your camera to login with Biometric authentication.</Typography>
        <PrimarySwitch checked={openFingerprintModal} onChange={() => setOpenFingerprintModal(true)} />
      </Box>
      <Link to='/signup/account-complete'><Button variant='btnPrimary' className={styles.mb6}>Set Up</Button></Link>
      <FaceRecognitionModal open={openFaceModal} handleClose={() => setOpenFaceModal(false)} />
      <FingerprintModal open={openFingerprintModal} handleClose={() => setOpenFingerprintModal(false)} />
    </Paper>
  </Paper>
}

export default BioSetup