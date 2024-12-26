import { Link } from 'react-router-dom'
import cx from 'classnames'
import { Paper, Typography, Box, Chip, Button, Link as MuiLink, TextField } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import styles from '@/styles/common.module.scss'
import authStyles from '@/components/SignUp/index.module.scss'

const Verification = () => {
  return <Paper className={authStyles.basePaper}>
    <Paper className={authStyles.inputPanel}>
      <Link className={styles.noDecoration} to='/login'><Box className={`${authStyles.backContainer} ${styles.mb10}`}>
        <ArrowBackIcon className={`${styles.mr2} ${styles.fs20}`} />
        <Typography className={authStyles.backText}>Back</Typography>
      </Box></Link>
      <Typography className={cx(authStyles.authPageHeader, styles.mb7)}>Verification</Typography>
      <Chip label='We have sent a verification code to your email-hermes8527@gmmail.com' className={cx(authStyles.warningMsg, styles.mb6, styles.p4)}></Chip>
      <Typography className={cx(authStyles.inputLabel, styles.mb3)}>Verification Code</Typography>
      <TextField placeholder='Enter verification code' className={`${authStyles.inputField} ${styles.mb3}`} variant='outlined' />
      <Box className={`${styles.containerEnd} ${styles.mb12}`}><MuiLink href='/login' className={`${authStyles.authLink} ${styles.textPrimary}`}>Change Email</MuiLink></Box>
      <Link to='/login/submit-otp'><Button className={cx(styles.primaryButton, styles.mb6)}>Submit</Button></Link>
    </Paper>
  </Paper>
}

export default Verification