import { Box, Modal, Typography } from "@mui/material"
import cx from 'classnames'

import completedModalStyles from './index.module.scss'
import styles from '../../../styles/common.module.scss'

interface CompletedModalProps {
  open: boolean;
  onClose: () => void;
}

const CompletedModal = ({ open, onClose }: CompletedModalProps) => {
  return <Modal
    open={open}
    onClose={onClose}
    aria-labelledby="modal-modal-title"
    aria-describedby="modal-modal-description"
    className={completedModalStyles.modalWrapper}
  >
    <Box className={completedModalStyles.modalContainer}>
      <Box className={cx(completedModalStyles.modalBody)}>
        <img src='/assets/images/Check.png' alt='Not Found' className={styles.mb4} width={64} height={64} />
        <Typography className={completedModalStyles.label}>Your Transaction Completed</Typography>
      </Box>
    </Box>
  </Modal>
}

export default CompletedModal