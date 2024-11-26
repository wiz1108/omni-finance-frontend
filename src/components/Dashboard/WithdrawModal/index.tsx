import { Box, Button, IconButton, Modal, Typography } from "@mui/material"
import { Close } from "@mui/icons-material"
import cx from 'classnames'

import CoinCheckBox from "./CoinCheckBox"

import dashboardStyles from '../index.module.scss'
import styles from '../../../styles/common.module.scss'

interface WithdrawModalProps {
  open: boolean;
  onClose: () => void
}

const WithdrawModal = ({ open, onClose }: WithdrawModalProps) => {
  return <Modal
    open={open}
    onClose={onClose}
    aria-labelledby="modal-modal-title"
    aria-describedby="modal-modal-description"
    className={dashboardStyles.modalWrapper}
  >
    <Box className={dashboardStyles.modalContainer}>
      <Box className={dashboardStyles.modalHeader}>
        <Typography className={dashboardStyles.selectCaption}>Select Asset</Typography>
        <IconButton aria-label="close" onClick={() => onClose()}>
          <Close sx={{ fontSize: '24px', color: '#090914' }} />
        </IconButton>
      </Box>
      <Box className={cx(dashboardStyles.modalBody, styles.mb10)}>
        <Typography className={cx(dashboardStyles.modalCaption, styles.mb6)}>Select your asset for withdraw</Typography>
        <CoinCheckBox image='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' label='Bitcoin (BTC)' price='$8,000' />
        <CoinCheckBox image='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' label='Ethereum (ETH)' price='$2,000' />
        <CoinCheckBox image='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' label='Tether (USDT)' price='$200' />
        <CoinCheckBox image='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' label='BNB' price='$200' />
        <CoinCheckBox image='https://s2.coinmarketcap.com/static/img/coins/64x64/52.png' label='Ripple (XRP)' price='$100' />
        <Button variant='contained' className={cx(dashboardStyles.modalButton, styles.floatRight)} sx={{ textDecoration: 'none' }}>Next</Button>
      </Box>
    </Box>
  </Modal>
}

export default WithdrawModal