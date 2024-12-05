import { Box, Button, IconButton, Link as MuiLink, Modal, TextField, Typography } from "@mui/material"
import { Close } from "@mui/icons-material"
import cx from 'classnames'

import verifyModalStyles from './index.module.scss'
import styles from '../../../../styles/common.module.scss'

interface VerificationModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const VerificationModal = ({ open, onClose, onSubmit }: VerificationModalProps) => {
  return <Modal
    open={open}
    onClose={onClose}
    aria-labelledby="modal-modal-title"
    aria-describedby="modal-modal-description"
    className={verifyModalStyles.modalWrapper}
  >
    <Box className={verifyModalStyles.modalContainer}>
      <Box className={cx(verifyModalStyles.modalBody)}>
        <Box className={cx(verifyModalStyles.topContainer, styles.mb9)}>
          <IconButton aria-label="close" onClick={() => onClose()}>
            <Close sx={{ fontSize: '24px', color: '#090914' }} />
          </IconButton>
        </Box>
        <Typography className={cx(verifyModalStyles.title, styles.mb6)}>Verification</Typography>
        <div className={`${verifyModalStyles.sentVerification} ${styles.mb6}`}>We have sent a verification code to your email-hermes8527@gmail.com</div>
        <Typography className={cx(verifyModalStyles.verificationCode, styles.mb3)}>Verification Code</Typography>
        <TextField placeholder='Enter verification code' className={cx(styles.roundInput, styles.inputField, styles.mb3)} variant='outlined' />
        <Box className={`${styles.containerEnd} ${styles.mb10}`}><MuiLink href='/login' className={`${verifyModalStyles.resend} ${styles.textPrimary}`}>Resend</MuiLink></Box>
        <Button className={styles.primaryButton} onClick={() => onSubmit()}>Submit</Button>
      </Box>
    </Box>
  </Modal>
}

export default VerificationModal