import { Box, Modal, Typography } from "@mui/material"
import cx from 'classnames'

import modalStyles from './index.module.scss'
import styles from '../../../../styles/common.module.scss'

interface CompleteModalProps {
  open: boolean;
  onClose: () => void
}

const CompleteModal = ({ open, onClose }: CompleteModalProps) => {
  return <Modal
    open={open}
    onClose={onClose}
    aria-labelledby="modal-modal-title"
    aria-describedby="modal-modal-description"
    className={modalStyles.modalWrapper}
  >
    <Box className={modalStyles.completeModalContainer}>
      <Box className={cx(modalStyles.completeModalBody)}>
        <img src='/assets/images/Check.png' alt='Not Found' className={styles.mb12} />
        <Typography className={cx(modalStyles.completeLabel)}>Apartment Booking Completed</Typography>
      </Box>
    </Box>
  </Modal>
}

export default CompleteModal