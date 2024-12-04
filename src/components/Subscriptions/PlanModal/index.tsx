import cx from 'classnames'
import { Close } from "@mui/icons-material";
import { Box, Button, IconButton, Modal, Typography } from "@mui/material";

import CheckBox from '../CheckBox'

import modalStyles from './index.module.scss'
import styles from '../../../styles/common.module.scss'

interface PlanModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const PlanModal = ({ open, onClose, onSubmit }: PlanModalProps) => <Modal
  open={open}
  onClose={onClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
  className={modalStyles.modalWrapper}
>
  <Box className={modalStyles.modalContainer}>
    <Box className={modalStyles.modalHeader}>
      <Typography className={modalStyles.confirmationCaption}>Subscription</Typography>
      <IconButton aria-label="close" onClick={() => onClose()}>
        <Close sx={{ fontSize: '24px', color: '#090914' }} />
      </IconButton>
    </Box>
    <Box className={modalStyles.modalBody}>
      <Typography className={modalStyles.subtitle}>Plan</Typography>
      <Box className={cx(modalStyles.fieldContainer, styles.mb5)}>
        <Typography className={modalStyles.fieldLabel}>Plan Name</Typography>
        <Typography className={modalStyles.fieldValue}>Data Subscriptions</Typography>
      </Box>
      <Typography className={modalStyles.subtitle}>Features</Typography>
      <Box className={cx(modalStyles.checkBoxContainer, styles.mb5)}>
        <CheckBox label='5GB high-speed data' checked />
        <CheckBox label='Up to 50 Mbps' checked />
        <CheckBox label='30 days from activation' checked />
        <CheckBox label='Free unlimited social media usage (Facebook, WhatsApp, Instagram)' checked />
        <CheckBox label='Nighttime data bonus: 2GB (12 AM - 6 AM)' checked />
        <CheckBox label='Nationwide data coverage' checked />
      </Box>
      <Typography className={modalStyles.subtitle}>Price</Typography>
      <Box className={cx(modalStyles.fieldContainer, styles.mb2)}>
        <Typography className={modalStyles.fieldLabel}>Exclusive of taxes</Typography>
        <Typography className={modalStyles.fieldValue}>$9.99/Month</Typography>
      </Box>
      <Box className={cx(modalStyles.fieldContainer, styles.mb4)}>
        <Typography className={modalStyles.fieldLabel}>Auto-renewal</Typography>
        <Typography className={modalStyles.fieldValue}>10% off</Typography>
      </Box>
      <Box className={cx(styles.containerEnd, styles.mb5)}>
        <CheckBox label='Auto-renewal' />
      </Box>
      <Typography className={modalStyles.subtitle}>Eligibility</Typography>
      <Box className={cx(modalStyles.checkBoxContainer, styles.mb5)}>
        <CheckBox label='New and existing customers' checked />
        <CheckBox label='Compatible with 4G and 5G devices' checked />
      </Box>
      <Typography className={modalStyles.subtitle}>Activation Time</Typography>
      <Box className={styles.mb5}>
        <CheckBox label='Instant activation upon successful payment' checked />
      </Box>
      <Typography className={modalStyles.subtitle}>Customer Support</Typography>
      <Box className={cx(modalStyles.checkBoxContainer, styles.mb15)}>
        <CheckBox label='24/7 Chat Support via the mobile app' checked />
        <CheckBox label='Helpline: 1-800-DATA-PLAN' checked />
      </Box>

      <Box className={styles.containerEnd}>
        <Button variant='contained' className={modalStyles.nextButton} onClick={() => onSubmit()}>Continue</Button>
      </Box>
    </Box>
  </Box>
</Modal>

export default PlanModal