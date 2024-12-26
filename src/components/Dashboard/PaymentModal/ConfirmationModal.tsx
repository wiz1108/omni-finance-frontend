import { Box, Button, IconButton, Modal, Typography } from '@mui/material'
import { Close } from '@mui/icons-material'
import cx from 'classnames'

import paymentStyles from '@/components/Dashboard/PaymentModal/index.module.scss'
import dashboardStyles from '@/components/Dashboard/index.module.scss'
import styles from '@/styles/common.module.scss'

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const ConfirmationModal = ({ open, onClose, onSubmit }: ConfirmationModalProps) => {
  return <Modal
    open={open}
    onClose={onClose}
    aria-labelledby='modal-modal-title'
    aria-describedby='modal-modal-description'
    className={dashboardStyles.modalWrapper}
  >
    <Box className={dashboardStyles.modalContainer}>
      <Box className={cx(dashboardStyles.modalBody)}>
        <Box className={cx(styles.containerBetween, styles.mb6px)}>
          <Typography className={paymentStyles.confirmationLabel}>Confirmation</Typography>
          <IconButton aria-label='close' onClick={() => onClose()}>
            <Close sx={{ fontSize: '24px', color: '#090914' }} />
          </IconButton>
        </Box>
        <Typography className={cx(paymentStyles.checkPaymentLabel, styles.mb30px)}>Please check to proceed the payment</Typography>
        <Typography className={cx(paymentStyles.paymentFieldLabel, styles.mb10px)}>Asset</Typography>
        <Box className={cx(styles.containerBetween, styles.mb7)}>
          <Typography className={paymentStyles.paymentFieldName}>Bitcoin (BTC)</Typography>
          <Typography className={paymentStyles.paymentFieldValue}>$8,000</Typography>
        </Box>
        <Typography className={cx(paymentStyles.paymentFieldLabel, styles.mb3)}>Payment Method</Typography>
        <Typography className={cx(paymentStyles.paymentFieldName, styles.mb1)}>Mastercard</Typography>
        <Typography className={cx(paymentStyles.paymentFieldValueWeak, styles.mb7)}>116 **** ****</Typography>

        <Box className={paymentStyles.paymentConfirmationButtonContainer}>
          <Button variant='contained' className={paymentStyles.cancelButton}>Cancel</Button>
          <Button variant='contained' className={paymentStyles.confirmButton} onClick={() => onSubmit()}>Confirm</Button>
        </Box>
      </Box>
    </Box>
  </Modal>
}

export default ConfirmationModal