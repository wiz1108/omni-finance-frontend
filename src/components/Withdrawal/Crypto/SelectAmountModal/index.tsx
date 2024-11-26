import cx from 'classnames'
import { Close, KeyboardArrowLeft } from "@mui/icons-material";
import { Box, Button, IconButton, Modal, TextField, Typography } from "@mui/material";

import modalStyles from './index.module.scss'
import styles from '../../../../styles/common.module.scss'

interface SelectAmountModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const SelectAmountModal = ({ open, onClose, onSubmit }: SelectAmountModalProps) => <Modal
  open={open}
  onClose={onClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
  className={modalStyles.modalWrapper}
>
  <Box className={modalStyles.modalContainer}>
    <Box className={modalStyles.modalHeader}>
      <Typography className={modalStyles.selectAmountCaption}>Select Amount</Typography>
      <IconButton aria-label="close" onClick={() => onClose()}>
        <Close sx={{ fontSize: '24px', color: '#090914' }} />
      </IconButton>
    </Box>
    <Box className={modalStyles.modalBody}>
      <Typography className={modalStyles.amountCaption}>Amount you have</Typography>
      <Box className={modalStyles.coinInfoContainer}>
        <Box className={modalStyles.coinInnerContainer}>
          <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' width={48} height={48} alt='Not Found' />
          <Typography className={modalStyles.coinName}>Bitcoin (BTC)</Typography>
        </Box>
        <Typography className={modalStyles.coinPrice}>$8,000</Typography>
      </Box>
      <Typography className={modalStyles.addAmountDescCaption}>Add amount you want to withdraw</Typography>
      <Typography className={modalStyles.addAmountCaption}>Add Amount</Typography>
      <TextField placeholder='Add Amount' className={cx(styles.roundInput, styles.mb10)} variant='outlined' />
      <Box className={styles.containerEnd}>
        <Button variant='outlined' className={cx(modalStyles.backButton, styles.mr5)}><KeyboardArrowLeft className={styles.mr10px} sx={{ fontSize: '20px' }} />Back</Button>
        <Button variant='contained' className={modalStyles.nextButton} onClick={() => onSubmit()}>Request Payment</Button>
      </Box>
    </Box>
  </Box>
</Modal>

export default SelectAmountModal