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
      <Typography variant='authPageHeader' className={styles.mb10}>Face Recognition Setup</Typography>
      <Typography variant='inputLabel' className={styles.mb7}>Place your face in front of camera and maintain to capture all parts of your fingerprint.</Typography>
      <div className={styles.mb6} style={{ width: '208px', height: '224px', backgroundColor: '#F6F6F6' }}></div>
      <Chip variant='warningMsg' label='Ensure your finger is clean and dry for accurate scanning' className={styles.mb12}></Chip>
      <Box className={authStyles.tfaButtonContainer}>
        <Button variant='btnLight' className={`${styles.mb6} ${styles.w60}`}>Reset</Button>
        <Button variant='btnPrimary' className={`${styles.mb6} ${styles.w60}`}>Set Up</Button>
      </Box>
    </Box>
  </Modal>
}

export default FaceRecognitionModal