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
        <Typography className={cx(modalStyles.checkPaymentLabel, styles.mb7)}>Please check to proceed subscribe</Typography>
        <Typography className={cx(modalStyles.paymentFieldLabel, styles.mb10px)}>Bill For</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={modalStyles.paymentFieldName}>Subscription</Typography>
          <Typography className={modalStyles.paymentFieldValue}>Data Subscriptions</Typography>
        </Box>
        <Typography className={cx(modalStyles.paymentFieldLabel, styles.mb10px)}>Subscription Type</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={modalStyles.paymentFieldName}>Type</Typography>
          <Typography className={modalStyles.paymentFieldValue}>Streaming</Typography>
        </Box>
        <Typography className={cx(modalStyles.paymentFieldLabel, styles.mb10px)}>Subscription Period</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={modalStyles.paymentFieldName}>Period</Typography>
          <Typography className={modalStyles.paymentFieldValue}>Jan 1, 2024 - Jan 31, 2024</Typography>
        </Box>
        <Typography className={cx(modalStyles.paymentFieldLabel, styles.mb10px)}>Price</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={modalStyles.paymentFieldName}>Total amount</Typography>
          <Typography className={modalStyles.paymentFieldValue}>$9.99/Month</Typography>
        </Box>
        <Typography className={cx(modalStyles.paymentFieldLabel, styles.mb10px)}>Payment Method</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={modalStyles.paymentFieldName}>Method</Typography>
          <Typography className={modalStyles.paymentFieldValue}>Mastercard</Typography>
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