import { Box, Button, IconButton, Modal, Typography } from "@mui/material"
import { Close } from "@mui/icons-material"
import cx from 'classnames'

import modalStyles from './index.module.scss'
import styles from '../../../styles/common.module.scss'

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const ConfirmationModal = ({ open, onClose, onSubmit }: ConfirmationModalProps) => {
  return <Modal
    open={open}
    onClose={onClose}
    aria-labelledby="modal-modal-title"
    aria-describedby="modal-modal-description"
    className={modalStyles.modalWrapper}
  >
    <Box className={modalStyles.modalContainer}>
      <Box className={cx(modalStyles.modalBody)}>
        <Box className={cx(styles.containerBetween, styles.mb6px)}>
          <Typography className={modalStyles.confirmationLabel}>Confirmation</Typography>
          <IconButton aria-label="close" onClick={() => onClose()}>
            <Close sx={{ fontSize: '24px', color: '#090914' }} />
          </IconButton>
        </Box>
        <Typography className={cx(modalStyles.checkPaymentLabel, styles.mb7)}>Please check to proceed the payment</Typography>
        <Typography className={cx(modalStyles.paymentFieldLabel, styles.mb10px)}>Bill For</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={modalStyles.paymentFieldName}>Bill For</Typography>
          <Typography className={modalStyles.paymentFieldValue}>Electricity</Typography>
        </Box>
        <Typography className={cx(modalStyles.paymentFieldLabel, styles.mb10px)}>Provider</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={modalStyles.paymentFieldName}>Provider</Typography>
          <Typography className={modalStyles.paymentFieldValue}>Vattenfall</Typography>
        </Box>
        <Typography className={cx(modalStyles.paymentFieldLabel, styles.mb10px)}>Account</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={modalStyles.paymentFieldName}>Account Number</Typography>
          <Typography className={modalStyles.paymentFieldValue}>1234567890</Typography>
        </Box>
        <Typography className={cx(modalStyles.paymentFieldLabel, styles.mb10px)}>Amount</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={modalStyles.paymentFieldName}>Total amount</Typography>
          <Typography className={modalStyles.paymentFieldValue}>$ 100</Typography>
        </Box>

        <Box className={modalStyles.paymentConfirmationButtonContainer}>
          <Button variant='outlined' className={modalStyles.cancelButton}>Edit Bill</Button>
          <Button variant='contained' className={modalStyles.confirmButton} onClick={() => onSubmit()}>Confirm</Button>
        </Box>
      </Box>
    </Box>
  </Modal>
}

export default ConfirmationModal