import cx from 'classnames'
import { Close } from "@mui/icons-material";
import { Box, Button, IconButton, Modal, Typography } from "@mui/material";

import modalStyles from './index.module.scss'
import styles from '../../../styles/common.module.scss'

interface DetailsModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const DetailsModal = ({ open, onClose, onSubmit }: DetailsModalProps) => <Modal
  open={open}
  onClose={onClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
  className={modalStyles.modalWrapper}
>
  <Box className={modalStyles.modalContainer}>
    <Box className={modalStyles.modalHeader}>
      <Typography className={modalStyles.confirmationCaption}>Purchase Confirmation Page</Typography>
      <IconButton aria-label="close" onClick={() => onClose()}>
        <Close sx={{ fontSize: '24px', color: '#090914' }} />
      </IconButton>
    </Box>
    <Box className={modalStyles.modalBody}>
      <Typography className={modalStyles.purchaseDetailsCaption}>Purchase Details</Typography>
      <Box className={modalStyles.fieldContainer}>
        <Typography className={modalStyles.fieldLabel}>Type of Purchase</Typography>
        <Typography className={modalStyles.fieldValue}>Virtual Card Purchase</Typography>
      </Box>
      <Box className={modalStyles.fieldContainer}>
        <Typography className={modalStyles.fieldLabel}>Amount</Typography>
        <Typography className={modalStyles.fieldValue}>$100</Typography>
      </Box>
      <Box className={modalStyles.fieldContainer}>
        <Typography className={modalStyles.fieldLabel}>Expiration date</Typography>
        <Typography className={modalStyles.fieldValue}>Valid until Dec 2025</Typography>
      </Box>
      <Box className={modalStyles.fieldContainer}>
        <Typography className={modalStyles.fieldLabel}>Card Holder Name</Typography>
        <Typography className={modalStyles.fieldValue}>John Doe</Typography>
      </Box>
      <Box className={cx(modalStyles.fieldContainer, styles.mb12)}>
        <Typography className={modalStyles.fieldLabel}>Partial Card Number</Typography>
        <Typography className={modalStyles.fieldValue}>**** **** **** 5678</Typography>
      </Box>
      <Box className={styles.containerEnd}>
        <Button variant='contained' className={modalStyles.nextButton} onClick={() => onSubmit()}>Continue</Button>
      </Box>
    </Box>
  </Box>
</Modal>

export default DetailsModal