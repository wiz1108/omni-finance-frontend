import cx from 'classnames'
import { Box, Button, IconButton, Modal, Typography } from '@mui/material'
import { Add, Close, KeyboardArrowLeft } from '@mui/icons-material'

import PaymentCheckBox from '@/components/Dashboard/PaymentModal/PaymentCheckBox'

import modalStyles from './index.module.scss'
import styles from '@/styles/common.module.scss'

interface DetailsModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const DetailsModal = ({ open, onClose, onSubmit }: DetailsModalProps) => <Modal
  open={open}
  onClose={onClose}
  aria-labelledby='modal-modal-title'
  aria-describedby='modal-modal-description'
  className={modalStyles.modalWrapper}
>
  <Box className={modalStyles.modalContainer}>
    <Box className={modalStyles.modalHeader}>
      <Typography className={modalStyles.confirmationCaption}>Purchase Confirmation Page</Typography>
      <IconButton aria-label='close' onClick={() => onClose()}>
        <Close sx={{ fontSize: '24px', color: '#090914' }} />
      </IconButton>
    </Box>
    <Box className={modalStyles.modalBody}>
      <Typography className={cx(modalStyles.purchaseDetailsCaption, styles.mb4)}>Payment Summary</Typography>
      <Box className={modalStyles.fieldContainer}>
        <Typography className={modalStyles.fieldLabel}>Subtotal</Typography>
        <Typography className={modalStyles.fieldValue}>$100</Typography>
      </Box>
      <Box className={modalStyles.fieldContainer}>
        <Typography className={modalStyles.fieldLabel}>Service Fee</Typography>
        <Typography className={modalStyles.fieldValue}>$3</Typography>
      </Box>
      <Box className={cx(modalStyles.fieldContainer, styles.mb10)}>
        <Typography className={modalStyles.fieldLabel}>Total Amount</Typography>
        <Typography className={modalStyles.fieldValue}>$103</Typography>
      </Box>
      <Box className={cx(styles.containerBetween, styles.alignItemsCenter, styles.mb7)}>
        <Typography className={modalStyles.purchaseDetailsCaption}>Select your payment method</Typography>
        <Button variant='contained' className={modalStyles.addNewCardButton}><Add className={styles.mr10px} sx={{ fontSize: '20px' }} /> Add New Card</Button>
      </Box>
      <PaymentCheckBox image='/assets/images/payments/mastercard.png' name='Mastercard' price='$8,000' />
      <PaymentCheckBox image='/assets/images/payments/visa.png' name='Visa' price='$2,000' />
      <PaymentCheckBox image='/assets/images/payments/paypal.png' name='Paypal' price='$200' />
      <PaymentCheckBox image='/assets/images/payments/apple-pay.png' name='Apple Pay' price='$200' />
      <PaymentCheckBox image='/assets/images/payments/google-pay.png' name='Google Pay' price='$100' />
      <Box className={cx(styles.containerEnd, styles.mt12)}>
        <Button variant='outlined' className={cx(modalStyles.backButton, styles.mr5)}><KeyboardArrowLeft className={styles.mr10px} sx={{ fontSize: '20px' }} />Back</Button>
        <Button variant='contained' className={modalStyles.requestPaymentButton} onClick={() => onSubmit()}>Confirm</Button>
      </Box>
    </Box>
  </Box>
</Modal>

export default DetailsModal