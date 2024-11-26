import cx from 'classnames'
import { Close, KeyboardArrowLeft } from "@mui/icons-material";
import { Box, Button, IconButton, InputLabel, Modal, TextField, Typography } from "@mui/material";

import modalStyles from './index.module.scss'
import styles from '../../../styles/common.module.scss'

interface AccountDetailModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const AccountDetailModal = ({ open, onClose, onSubmit }: AccountDetailModalProps) => <Modal
  open={open}
  onClose={onClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
  className={modalStyles.modalWrapper}
>
  <Box className={modalStyles.modalContainer}>
    <Box className={modalStyles.modalHeader}>
      <Typography className={modalStyles.selectCaption}>Electricity Bill</Typography>
      <IconButton aria-label="close" onClick={() => onClose()}>
        <Close sx={{ fontSize: '24px', color: '#090914' }} />
      </IconButton>
    </Box>
    <Box className={modalStyles.modalBody}>
      <Typography className={modalStyles.cardDetailsCaption}>Enter Account Details</Typography>
      <Box className={cx(modalStyles.formRow, styles.mb5)}>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>Account Number</InputLabel>
          <TextField placeholder='Enter Account Number' variant='outlined' className={styles.roundInput} />
        </Box>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>Name on Account</InputLabel>
          <TextField placeholder='Enter name on account' variant='outlined' className={styles.roundInput} />
        </Box>
      </Box>
      <Box className={cx(modalStyles.formRow, styles.mb7)}>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>Address Lookup</InputLabel>
          <TextField placeholder='Enter address lookup' variant='outlined' className={styles.roundInput} />
        </Box>
      </Box>
      <Box className={styles.containerEnd}>
        <Button variant='outlined' className={cx(modalStyles.backButton, styles.mr5)}><KeyboardArrowLeft className={styles.mr10px} sx={{ fontSize: '20px' }} />Back</Button>
        <Button variant='contained' className={modalStyles.nextButton} onClick={() => onSubmit()}>Continue</Button>
      </Box>
    </Box>
  </Box>
</Modal>

export default AccountDetailModal