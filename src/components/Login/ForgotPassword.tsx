import { Link } from 'react-router-dom'
import cx from 'classnames'
import { Paper, Typography, Box, Chip, Button, TextField } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import styles from '../../styles/common.module.scss'
import authStyles from '../SignUp/index.module.scss'

const ForgotPassword = () => {
  return <Paper variant='basePaper'>
    <Paper variant='inputPanel'>
      <Link className={styles.noDecoration} to='/login'><Box className={cx(authStyles.backContainer, styles.mb10)}>
        <ArrowBackIcon className={cx(styles.mr2, styles.fs20)} />
        <Typography variant='backText'>Back</Typography>
      </Box></Link>
      <Typography variant='authPageHeader' className={styles.mb7}>Forgot Password</Typography>
      <Chip variant='warningMsg' label='Write your email to get the OTP for changing the password' className={cx(styles.mb6, styles.p4)} sx={{ padding: '8px 16px !important' }}></Chip>
      <Typography variant='inputLabel' className={styles.mb3}>Email</Typography>
      <TextField placeholder='Write your email' className={cx(authStyles.inputField, styles.mb6)} variant='outlined' />
      <Link to='/login/submit-otp'><Button variant='btnPrimary' className={styles.mb6}>Get OTP</Button></Link>
    </Paper>
  </Paper>
}

export default ForgotPassword