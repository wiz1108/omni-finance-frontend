import { Box, Button, IconButton, Modal, Typography } from '@mui/material'
import { Close, Add, KeyboardArrowLeft } from '@mui/icons-material'
import cx from 'classnames'

import PaymentCheckBox from '@/components/Dashboard/PaymentModal/PaymentCheckBox'

import modalStyles from './index.module.scss'
import paymentStyles from '@/components/Payments/index.module.scss'
import styles from '@/styles/common.module.scss'

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const PaymentModal = ({ open, onClose, onSubmit }: PaymentModalProps) => {
  return <Modal
    open={open}
    onClose={onClose}
    aria-labelledby='modal-modal-title'
    aria-describedby='modal-modal-description'
    className={modalStyles.modalWrapper}
  >
    <Box className={modalStyles.modalContainer}>
      <Box className={modalStyles.modalHeader}>
        <Typography className={paymentStyles.selectCaption}>Select Payment Gateway</Typography>
        <IconButton aria-label='close' onClick={() => onClose()}>
          <Close sx={{ fontSize: '24px', color: '#090914' }} />
        </IconButton>
      </Box>
      <Box className={cx(modalStyles.modalBody)}>
        <Box className={cx(styles.containerBetween, styles.alignItemsCenter, styles.mb6)}>
          <Typography className={modalStyles.modalCaption}>Select your payment method</Typography>
          <Button variant='contained' className={modalStyles.addNewCardButton}><Add className={styles.mr10px} sx={{ fontSize: '20px' }} /> Add New Card</Button>
        </Box>
        <PaymentCheckBox image='/assets/images/payments/mastercard.png' name='Mastercard' price='$8,000' />
        <PaymentCheckBox image='/assets/images/payments/visa.png' name='Visa' price='$2,000' />
        <PaymentCheckBox image='/assets/images/payments/paypal.png' name='Paypal' price='$200' />
        <PaymentCheckBox image='/assets/images/payments/apple-pay.png' name='Apple Pay' price='$200' />
        <PaymentCheckBox image='/assets/images/payments/google-pay.png' name='Google Pay' price='$100' />
        <Box className={styles.containerEnd}>
          <Button variant='outlined' className={cx(modalStyles.backButton, styles.mr5)}><KeyboardArrowLeft className={styles.mr10px} sx={{ fontSize: '20px' }} />Back</Button>
          <Button variant='contained' className={modalStyles.requestPaymentButton} onClick={() => onSubmit()}>Request Payment</Button>
        </Box>
      </Box>
    </Box>
  </Modal>
}

export default PaymentModal