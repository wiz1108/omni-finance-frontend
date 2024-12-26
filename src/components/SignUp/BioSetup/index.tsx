import { useState } from 'react'
import { Link } from 'react-router-dom'
import cx from 'classnames'
import { Paper, Typography, Box, Button } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import FaceRecognitionModal from './FaceRecognitionModal'
import FingerprintModal from './FingerprintModal'
import PrimarySwitch from '@/components/common/Switch'

import styles from '@/styles/common.module.scss'
import authStyles from '@/components/SignUp/index.module.scss'

const BioSetup = () => {
  const [openFaceModal, setOpenFaceModal] = useState(false)
  const [openFingerprintModal, setOpenFingerprintModal] = useState(false)

  return <Paper className={authStyles.basePaper}>
    <Paper className={authStyles.inputPanel}>
      <Box className={cx(styles.containerBetween, styles.mb10)}>
        <Link className={styles.noDecoration} to='/signup/2fa'>
          <Box className={authStyles.backContainer}>
            <ArrowBackIcon className={cx(styles.mr2, styles.fs20)} />
            <Typography className={authStyles.backText}>Back</Typography>
          </Box>
        </Link>
        <Typography className={authStyles.skipText}>Skip</Typography>
      </Box>
      <Typography className={cx(authStyles.authPageHeader, styles.mb12)}>Biometric/Face Recognition Setup</Typography>
      <Typography className={cx(authStyles.authNote, styles.mb8)}>Choose option for biometric authentication.</Typography>
      <Typography className={cx(authStyles.tfaLabel, styles.mb4)}>Fingerprint Setup</Typography>
      <Box className={cx(authStyles.tfaContainerBetween, styles.mb10)}>
        <Typography className={authStyles.tfaDescription}>Allow your fingerprint sensor for Biometric authentication.</Typography>
        <PrimarySwitch checked={openFaceModal} onChange={() => setOpenFaceModal(true)} />
      </Box>
      <Typography className={cx(authStyles.tfaLabel, styles.mb4)}>Face Recognition Setup</Typography>
      <Box className={cx(authStyles.tfaContainerBetween, styles.mb10)}>
        <Typography className={authStyles.tfaDescription}>Allow your camera to login with Biometric authentication.</Typography>
        <PrimarySwitch checked={openFingerprintModal} onChange={() => setOpenFingerprintModal(true)} />
      </Box>
      <Link to='/signup/account-complete'><Button className={cx(styles.primaryButton, styles.mb6)}>Set Up</Button></Link>
      <FaceRecognitionModal open={openFaceModal} handleClose={() => setOpenFaceModal(false)} />
      <FingerprintModal open={openFingerprintModal} handleClose={() => setOpenFingerprintModal(false)} />
    </Paper>
  </Paper>
}

export default BioSetup