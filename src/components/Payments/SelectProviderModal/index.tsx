import cx from 'classnames'
import { Close } from '@mui/icons-material'
import { Box, Button, FormControl, IconButton, InputLabel, MenuItem, Modal, Select, Typography } from '@mui/material'

import modalStyles from './index.module.scss'
import paymentStyles from '@/components/Payments/index.module.scss'
import styles from '@/styles/common.module.scss'

interface SelectProviderModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const SelectProviderModal = ({ open, onClose, onSubmit }: SelectProviderModalProps) => <Modal
  open={open}
  onClose={onClose}
  aria-labelledby='modal-modal-title'
  aria-describedby='modal-modal-description'
  className={modalStyles.modalWrapper}
>
  <Box className={modalStyles.modalContainer}>
    <Box className={modalStyles.modalHeader}>
      <Typography className={paymentStyles.selectCaption}>Electricity Bill</Typography>
      <IconButton aria-label='close' onClick={() => onClose()}>
        <Close sx={{ fontSize: '24px', color: '#090914' }} />
      </IconButton>
    </Box>
    <Box className={modalStyles.modalBody}>
      <Typography className={modalStyles.providerLabel}>Select Provider</Typography>
      <InputLabel id='demo-simple-select-label' className={cx(modalStyles.inputLabel, styles.mb3)}>Select Provider</InputLabel>
      <FormControl fullWidth className={styles.mb7}>
        <Select
          labelId='demo-simple-select-label'
          id='demo-simple-select'
          inputProps={{ 'aria-label': 'Without label' }}
          className={styles.roundSelect}
        >
          <MenuItem value='mastercard'><Box className={modalStyles.cardContainer}>
            <img src='/assets/images/payments/mastercard.png' width={52} height={36} alt='Not Found' />
            Vattenfall
          </Box></MenuItem>
          <MenuItem value='visa'><Box className={modalStyles.cardContainer}>
            <img src='/assets/images/payments/visa.png' width={52} height={36} alt='Not Found' />
            EDF
          </Box></MenuItem>
          <MenuItem value='paypal'><Box className={modalStyles.cardContainer}>
            <img src='/assets/images/payments/paypal.png' width={52} height={36} alt='Not Found' />
            E.ON for electricity
          </Box></MenuItem>
        </Select>
      </FormControl>
      <Box className={styles.containerEnd}>
        <Button variant='contained' className={modalStyles.nextButton} onClick={() => onSubmit()}>Continue</Button>
      </Box>
    </Box>
  </Box>
</Modal>

export default SelectProviderModal