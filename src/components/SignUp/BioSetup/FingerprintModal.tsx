import cx from 'classnames'
import { Modal, Typography, Box, Chip, Button } from '@mui/material'

import biometricStyles from './index.module.scss'

import styles from '../../../styles/common.module.scss'
import authStyles from '../../SignUp/index.module.scss'

interface FingerprintModalProps {
  open: boolean,
  handleClose: (event: {}, reason: "backdropClick" | "escapeKeyDown") => void
}

const FingerprintModal = ({ open, handleClose }: FingerprintModalProps) => {
  return <Modal
    open={open}
    onClose={handleClose}
    aria-labelledby="face-recognition-modal"
    aria-describedby="face-recognition-description"
  >
    <Box className={biometricStyles.modalContainer}>
      <Typography className={cx(authStyles.authPageHeader, styles.mb10)}>Fingerprint Setup</Typography>
      <Typography className={cx(authStyles.inputLabel, styles.mb7)}>Place your finger on the sensor, then lift and repeat to capture all parts of your fingerprint.</Typography>
      <div className={styles.mb6} style={{ width: '208px', height: '224px', backgroundColor: '#F6F6F6' }}></div>
      <Chip label='Scan successful' className={cx(biometricStyles.biometricSuccess, styles.mb12)}></Chip>
      <Box className={authStyles.tfaButtonContainer}>
        <Button className={cx(authStyles.lightButton, styles.mb6, styles.w60)}>Reset</Button>
        <Button className={cx(styles.primaryButton, styles.mb6, styles.w60)}>Set Up</Button>
      </Box>
    </Box>
  </Modal>
}

export default FingerprintModal