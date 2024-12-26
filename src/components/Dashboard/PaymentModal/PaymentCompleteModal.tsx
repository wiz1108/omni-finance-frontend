import { Box, Button, Modal, Typography } from '@mui/material'
import cx from 'classnames'

import paymentStyles from '@/components/Dashboard/PaymentModal/index.module.scss'
import dashboardStyles from '@/components/Dashboard/index.module.scss'
import styles from '@/styles/common.module.scss'

interface PaymentCompleteModalProps {
  open: boolean;
  onClose: () => void
}

const PaymentCompleteModal = ({ open, onClose }: PaymentCompleteModalProps) => {
  return <Modal
    open={open}
    onClose={onClose}
    aria-labelledby='modal-modal-title'
    aria-describedby='modal-modal-description'
    className={dashboardStyles.modalWrapper}
  >
    <Box className={paymentStyles.paymentCompleteModalContainer}>
      <Box className={cx(paymentStyles.paymentCompleteModalBody)}>
        <img src='/assets/images/Check.png' alt='Not Found' className={styles.mb4} />
        <Typography className={cx(paymentStyles.paymentCompletedLabel, styles.mb15)}>Payment Completed</Typography>
        <Typography className={cx(paymentStyles.transactionDetailLabel, styles.mb5)}>Transaction Details</Typography>
        <Box className={cx(styles.containerBetween, styles.fullWidth, styles.mb3)}>
          <Typography className={paymentStyles.paymentCompleteFieldLabel}>Date</Typography>
          <Typography className={paymentStyles.paymentCompleteFieldLabel}>28/10/2024</Typography>
        </Box>
        <Box className={cx(styles.containerBetween, styles.fullWidth, styles.mb3)}>
          <Typography className={paymentStyles.paymentCompleteFieldLabel}>Payment Method</Typography>
          <Typography className={paymentStyles.paymentCompleteFieldLabel}>Mastercard</Typography>
        </Box>
        <Box className={cx(styles.containerBetween, styles.fullWidth, styles.mb10)}>
          <Typography className={paymentStyles.paymentCompleteFieldLabel}>Total</Typography>
          <Typography className={paymentStyles.paymentCompleteFieldLabel}>$8,000</Typography>
        </Box>
        <Button variant='contained' className={paymentStyles.viewInvoiceButton}>View Invoice</Button>
      </Box>
    </Box>
  </Modal>
}

export default PaymentCompleteModal