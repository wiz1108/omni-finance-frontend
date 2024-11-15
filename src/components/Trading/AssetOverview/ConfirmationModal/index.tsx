import { Box, Button, IconButton, Modal, Typography } from "@mui/material"
import { Close } from "@mui/icons-material"
import cx from 'classnames'

import confirmModalStyles from './index.module.scss'
import styles from '../../../../styles/common.module.scss'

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
    className={confirmModalStyles.modalWrapper}
  >
    <Box className={confirmModalStyles.modalContainer}>
      <Box className={cx(confirmModalStyles.modalBody)}>
        <Box className={cx(confirmModalStyles.topContainer, styles.mb1)}>
          <Typography className={confirmModalStyles.modalTitle}>Confirmation</Typography>
          <IconButton aria-label="close" onClick={() => onClose()}>
            <Close sx={{ fontSize: '24px', color: '#090914' }} />
          </IconButton>
        </Box>
        <Typography className={cx(confirmModalStyles.modalCaption, styles.mb7)}>Please check to proceed the trade</Typography>
        <Typography className={confirmModalStyles.fieldLabel}>Price</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={confirmModalStyles.fieldName}>Bitcoin (BTC)</Typography>
          <Typography className={confirmModalStyles.fieldValue}>$140</Typography>
        </Box>
        <Typography className={confirmModalStyles.fieldLabel}>Type</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={confirmModalStyles.fieldName}>Transaction Type</Typography>
          <Typography className={confirmModalStyles.fieldValue}>Buy</Typography>
        </Box>
        <Typography className={confirmModalStyles.fieldLabel}>Amount</Typography>
        <Box className={cx(styles.containerBetween, styles.mb5)}>
          <Typography className={confirmModalStyles.fieldName}>Total amount</Typography>
          <Typography className={confirmModalStyles.fieldValue}>184248.00</Typography>
        </Box>
        <Typography className={confirmModalStyles.fieldLabel}>Fee</Typography>
        <Box className={cx(styles.containerBetween, styles.mb10)}>
          <Typography className={confirmModalStyles.fieldName}>Transaction Fee</Typography>
          <Typography className={confirmModalStyles.fieldValue}>$10.00</Typography>
        </Box>

        <Box className={confirmModalStyles.buttonContainer}>
          <Button variant='outlined' className={confirmModalStyles.editTradeButton}>Edit Trade</Button>
          <Button variant='contained' className={confirmModalStyles.confirmButton} onClick={() => onSubmit()}>Confirm</Button>
        </Box>
      </Box>
    </Box>
  </Modal>
}

export default ConfirmationModal