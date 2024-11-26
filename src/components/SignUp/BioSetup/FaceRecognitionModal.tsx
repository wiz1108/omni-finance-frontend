import cx from 'classnames'
import { Modal, Typography, Box, Chip, Button } from '@mui/material'

import biometricStyles from './index.module.scss'

import styles from '../../../styles/common.module.scss'
import authStyles from '../../SignUp/index.module.scss'

interface FaceRecognitionModalProps {
  open: boolean,
  handleClose: (event: {}, reason: "backdropClick" | "escapeKeyDown") => void
}

const FaceRecognitionModal = ({ open, handleClose }: FaceRecognitionModalProps) => {
  return <Modal
    open={open}
    onClose={handleClose}
    aria-labelledby="face-recognition-modal"
    aria-describedby="face-recognition-description"
  >
    <Box className={biometricStyles.modalContainer}>
      <Typography className={cx(authStyles.authPageHeader, styles.mb10)}>Face Recognition Setup</Typography>
      <Typography className={cx(authStyles.inputLabel, styles.mb7)}>Place your face in front of camera and maintain to capture all parts of your fingerprint.</Typography>
      <div className={styles.mb6} style={{ width: '208px', height: '224px', backgroundColor: '#F6F6F6' }}></div>
      <Chip label='Ensure your finger is clean and dry for accurate scanning' className={cx(authStyles.warningMsg, styles.mb12)}></Chip>
      <Box className={authStyles.tfaButtonContainer}>
        <Button className={cx(authStyles.lightButton, styles.mb6, styles.w60)}>Reset</Button>
        <Button className={cx(styles.primaryButton, styles.mb6, styles.w60)}>Set Up</Button>
      </Box>
    </Box>
  </Modal>
}

export default FaceRecognitionModal