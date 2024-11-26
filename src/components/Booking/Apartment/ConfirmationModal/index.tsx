import { Box, Button, IconButton, Modal, Typography } from "@mui/material"
import { Close } from "@mui/icons-material"
import cx from 'classnames'

import modalStyles from './index.module.scss'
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
    className={modalStyles.modalWrapper}
  >
    <Box className={modalStyles.modalContainer}>
      <Box className={modalStyles.modalBody}>
        <Box className={modalStyles.headerContainer}>
          <Typography className={modalStyles.confirmationLabel}>Confirmation</Typography>
          <IconButton aria-label="close" onClick={() => onClose()}>
            <Close sx={{ fontSize: '24px', color: '#090914' }} />
          </IconButton>
        </Box>
        <Typography className={modalStyles.caption}>Please check to proceed the Booking</Typography>
        <Typography className={modalStyles.fieldName}>Bill For</Typography>
        <Box className={modalStyles.fieldContainer}>
          <Typography className={modalStyles.fieldLabel}>Bill For</Typography>
          <Typography className={modalStyles.fieldValue}>Ticket</Typography>
        </Box>
        <Typography className={cx(modalStyles.fieldName, styles.mb3)}>Destination</Typography>
        <Box className={modalStyles.destInfo}>
          <img src='/assets/images/apartment.jpg' width={82} height={64} className={modalStyles.destImage} />
          <Box className={modalStyles.destNames}>
            <Typography className={modalStyles.destName}>Pan Pacific Apartment</Typography>
            <Typography className={modalStyles.destLocation}>London</Typography>
          </Box>
        </Box>
        <Typography className={modalStyles.fieldName}>Area</Typography>
        <Box className={modalStyles.fieldContainer}>
          <Typography className={modalStyles.fieldLabel}>Total Area</Typography>
          <Typography className={modalStyles.fieldValue}>1200sq-ft</Typography>
        </Box>
        <Typography className={modalStyles.fieldName}>Location</Typography>
        <Box className={modalStyles.fieldContainer}>
          <Typography className={modalStyles.fieldLabel}>Apartment Location</Typography>
          <Typography className={modalStyles.fieldValue}>London</Typography>
        </Box>
        <Typography className={modalStyles.fieldName}>Amount</Typography>
        <Box className={cx(modalStyles.fieldContainer, styles.mb8)}>
          <Typography className={modalStyles.fieldLabel}>Total amount</Typography>
          <Typography className={modalStyles.fieldValue}>$ 2100</Typography>
        </Box>
        <Box className={modalStyles.buttonContainer}>
          <Button variant='outlined' className={modalStyles.cancelButton}>Edit Bill</Button>
          <Button variant='contained' className={modalStyles.confirmButton} onClick={() => onSubmit()}>Confirm</Button>
        </Box>
      </Box>
    </Box>
  </Modal>
}

export default ConfirmationModal