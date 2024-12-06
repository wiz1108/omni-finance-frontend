import { Box, Button, IconButton, Modal, Typography } from "@mui/material"
import { Close, Add, KeyboardArrowLeft } from "@mui/icons-material"
import cx from 'classnames'

import PaymentCheckBox from "./PaymentCheckBox"

import paymentStyles from './index.module.scss'
import styles from '../../../styles/common.module.scss'

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const PaymentModal = ({ open, onClose, onSubmit }: PaymentModalProps) => {
  return <Modal
    open={open}
    onClose={onClose}
    aria-labelledby="modal-modal-title"
    aria-describedby="modal-modal-description"
    className={paymentStyles.modalWrapper}
  >
    <Box className={paymentStyles.modalContainer}>
      <Box className={paymentStyles.modalHeader}>
        <Typography className={paymentStyles.selectCaption}>Interest & Rewards</Typography>
        <IconButton aria-label="close" onClick={() => onClose()}>
          <Close sx={{ fontSize: '24px', color: '#090914' }} />
        </IconButton>
      </Box>
      <Box className={cx(paymentStyles.modalBody)}>
        <Box className={cx(styles.containerBetween, styles.alignItemsCenter, styles.mb6)}>
          <Typography className={paymentStyles.modalCaption}>Select Method</Typography>
          <Button variant='contained' className={paymentStyles.addNewCardButton}><Add className={styles.mr10px} sx={{ fontSize: '20px' }} /> Add New Card</Button>
        </Box>
        <PaymentCheckBox image='/assets/images/payments/mastercard.png' name='Mastercard' />
        <PaymentCheckBox image='/assets/images/payments/visa.png' name='Visa' />
        <PaymentCheckBox image='/assets/images/payments/paypal.png' name='Paypal' />
        <PaymentCheckBox image='/assets/images/payments/apple-pay.png' name='Apple Pay' />
        <PaymentCheckBox image='/assets/images/payments/google-pay.png' name='Google Pay' />
        <Box className={styles.containerEnd}>
          <Button variant='outlined' className={cx(paymentStyles.backButton, styles.mr5)}><KeyboardArrowLeft className={styles.mr10px} sx={{ fontSize: '20px' }} />Back</Button>
          <Button variant='contained' className={paymentStyles.requestPaymentButton} onClick={() => onSubmit()}>Request Payment</Button>
        </Box>
      </Box>
    </Box>
  </Modal>
}

export default PaymentModal