import cx from 'classnames'
import { Close, KeyboardArrowLeft } from "@mui/icons-material";
import { Box, Button, IconButton, InputLabel, Modal, TextField, Typography } from "@mui/material";

import modalStyles from './index.module.scss'
import styles from '../../../../styles/common.module.scss'

interface PassengerDetailModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const PassengerDetailModal = ({ open, onClose, onSubmit }: PassengerDetailModalProps) => <Modal
  open={open}
  onClose={onClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
  className={modalStyles.modalWrapper}
>
  <Box className={modalStyles.modalContainer}>
    <Box className={modalStyles.modalHeader}>
      <Typography className={modalStyles.selectCaption}>Book a Flight</Typography>
      <IconButton aria-label="close" onClick={() => onClose()}>
        <Close sx={{ fontSize: '24px', color: '#090914' }} />
      </IconButton>
    </Box>
    <Box className={modalStyles.modalBody}>
      <Typography className={modalStyles.cardDetailsCaption}>Enter Passenger Details</Typography>
      <Box className={cx(modalStyles.formRow, styles.mb5)}>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>First Name</InputLabel>
          <TextField placeholder='Enter First Name' variant='outlined' className={styles.roundInput} />
        </Box>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>Last Name</InputLabel>
          <TextField placeholder='Enter Last Name' variant='outlined' className={styles.roundInput} />
        </Box>
      </Box>
      <Box className={cx(modalStyles.formRow, styles.mb7)}>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>Email</InputLabel>
          <TextField placeholder='Enter Email' variant='outlined' className={styles.roundInput} />
        </Box>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>Phone No</InputLabel>
          <TextField placeholder='Enter Phone No' variant='outlined' className={styles.roundInput} />
        </Box>
      </Box>
      <Box className={styles.containerEnd}>
        <Button variant='outlined' className={cx(modalStyles.backButton, styles.mr5)}><KeyboardArrowLeft className={styles.mr10px} sx={{ fontSize: '20px' }} />Back</Button>
        <Button variant='contained' className={modalStyles.nextButton} onClick={() => onSubmit()}>Continue</Button>
      </Box>
    </Box>
  </Box>
</Modal>

export default PassengerDetailModal