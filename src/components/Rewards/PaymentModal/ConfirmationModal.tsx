import { Box, Button, IconButton, Modal, Typography } from "@mui/material"
import { Close } from "@mui/icons-material"
import cx from 'classnames'

import paymentStyles from './index.module.scss'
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
    className={paymentStyles.modalWrapper}
  >
    <Box className={paymentStyles.modalContainer}>
      <Box className={cx(paymentStyles.modalBody)}>
        <Box className={cx(styles.containerBetween, styles.mb6px)}>
          <Typography className={paymentStyles.confirmationLabel}>Confirmation</Typography>
          <IconButton aria-label="close" onClick={() => onClose()}>
            <Close sx={{ fontSize: '24px', color: '#090914' }} />
          </IconButton>
        </Box>
        <Typography className={cx(paymentStyles.checkPaymentLabel, styles.mb30px)}>Please check to proceed the payment</Typography>
        <Typography className={cx(paymentStyles.paymentFieldLabel, styles.mb10px)}>Point</Typography>
        <Box className={cx(styles.containerBetween, styles.mb7)}>
          <Typography className={paymentStyles.paymentFieldName}>Redeemable Points</Typography>
          <Typography className={paymentStyles.paymentFieldValue}>1305</Typography>
        </Box>
        <Typography className={cx(paymentStyles.paymentFieldLabel, styles.mb3)}>Amount</Typography>
        <Box className={cx(styles.containerBetween, styles.mb7)}>
          <Typography className={paymentStyles.paymentFieldName}>Redeemable Amount</Typography>
          <Typography className={paymentStyles.paymentFieldValue}>$5.22</Typography>
        </Box>
        <Box className={paymentStyles.paymentConfirmationButtonContainer}>
          <Button variant='contained' className={paymentStyles.editButton}>Edit Bill</Button>
          <Button variant='contained' className={paymentStyles.confirmButton} onClick={() => onSubmit()}>Confirm</Button>
        </Box>
      </Box>
    </Box>
  </Modal>
}

export default ConfirmationModal