import cx from 'classnames'
import { Close } from "@mui/icons-material";
import { Box, Button, FormControl, IconButton, InputLabel, MenuItem, Modal, Select, TextField, Typography } from "@mui/material";

import modalStyles from './index.module.scss'
import bankStyles from '../index.module.scss'
import styles from '../../../../styles/common.module.scss'

interface AddCardModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const AddCardModal = ({ open, onClose, onSubmit }: AddCardModalProps) => <Modal
  open={open}
  onClose={onClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
  className={modalStyles.modalWrapper}
>
  <Box className={modalStyles.modalContainer}>
    <Box className={modalStyles.modalHeader}>
      <Typography className={modalStyles.addCardCaption}>Add Card</Typography>
      <IconButton aria-label="close" onClick={() => onClose()}>
        <Close sx={{ fontSize: '24px', color: '#090914' }} />
      </IconButton>
    </Box>
    <Box className={modalStyles.modalBody}>
      <Typography className={modalStyles.cardDetailsCaption}>Card Details</Typography>
      <InputLabel id="demo-simple-select-label" className={cx(modalStyles.inputLabel, styles.mb3)}>Card Type</InputLabel>
      <FormControl fullWidth className={styles.mb5}>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          inputProps={{ 'aria-label': 'Without label' }}
          className={styles.roundSelect}
        >
          <MenuItem value='mastercard'><Box className={bankStyles.cardContainer}>
            <img src='/assets/images/payments/mastercard.png' width={52} height={36} alt='Not Found' />
            Mastercard
          </Box></MenuItem>
          <MenuItem value='visa'><Box className={bankStyles.cardContainer}>
            <img src='/assets/images/payments/visa.png' width={52} height={36} alt='Not Found' />
            Visa
          </Box></MenuItem>
          <MenuItem value='paypal'><Box className={bankStyles.cardContainer}>
            <img src='/assets/images/payments/paypal.png' width={52} height={36} alt='Not Found' />
            Paypal
          </Box></MenuItem>
          <MenuItem value='apple-pay'><Box className={bankStyles.cardContainer}>
            <img src='/assets/images/payments/apple-pay.png' width={52} height={36} alt='Not Found' />
            Apple Pay
          </Box></MenuItem>
          <MenuItem value='google-pay'><Box className={bankStyles.cardContainer}>
            <img src='/assets/images/payments/google-pay.png' width={52} height={36} alt='Not Found' />
            Google Pay
          </Box></MenuItem>
        </Select>
      </FormControl>
      <Box className={cx(modalStyles.formRow, styles.mb5)}>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>Card Number</InputLabel>
          <TextField placeholder='Add Number' className={cx(styles.roundInput, styles.inputField)} variant='outlined' />
        </Box>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>Card Holder Name</InputLabel>
          <TextField placeholder='Add card holder name' className={cx(styles.roundInput, styles.inputField)} variant='outlined' />
        </Box>
      </Box>
      <Box className={cx(modalStyles.formRow, styles.mb10)}>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>CVV</InputLabel>
          <TextField placeholder='Add CVV' className={cx(styles.roundInput, styles.inputField)} variant='outlined' />
        </Box>
        <Box className={modalStyles.inputContainer}>
          <InputLabel id="demo-simple-select-label" className={modalStyles.inputLabel}>Expiration Date</InputLabel>
          <TextField placeholder='Add Expiration date' className={cx(styles.roundInput, styles.inputField)} variant='outlined' />
        </Box>
      </Box>
      <Box className={styles.containerEnd}>
        <Button variant='contained' className={modalStyles.nextButton} onClick={() => onSubmit()}>Save</Button>
      </Box>
    </Box>
  </Box>
</Modal>

export default AddCardModal