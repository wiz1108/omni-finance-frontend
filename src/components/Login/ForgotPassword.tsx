import { Link } from 'react-router-dom'
import cx from 'classnames'
import { Paper, Typography, Box, Chip, Button, TextField } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import styles from '@/styles/common.module.scss'
import authStyles from '@/components/SignUp/index.module.scss'

const ForgotPassword = () => {
  return <Paper className={authStyles.basePaper}>
    <Paper className={authStyles.inputPanel}>
      <Link className={styles.noDecoration} to='/login'><Box className={cx(authStyles.backContainer, styles.mb10)}>
        <ArrowBackIcon className={cx(styles.mr2, styles.fs20)} />
        <Typography className={authStyles.backText}>Back</Typography>
      </Box></Link>
      <Typography className={cx(authStyles.authPageHeader, styles.mb7)}>Forgot Password</Typography>
      <Chip label='Write your email to get the OTP for changing the password' className={cx(authStyles.warningMsg, styles.mb6, styles.p4)} sx={{ padding: '8px 16px !important' }}></Chip>
      <Typography className={cx(authStyles.inputLabel, styles.mb3)}>Email</Typography>
      <TextField placeholder='Write your email' className={cx(authStyles.inputField, styles.mb6)} variant='outlined' />
      <Link to='/login/submit-otp'><Button className={cx(styles.primaryButton, styles.mb6)}>Get OTP</Button></Link>
    </Paper>
  </Paper>
}

export default ForgotPassword