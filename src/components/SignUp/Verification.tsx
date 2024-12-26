import { Link } from 'react-router-dom'
import cx from 'classnames'
import { Paper, Typography, Box, Chip, Button, Link as MuiLink, TextField } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import styles from '@/styles/common.module.scss'
import authStyles from '@/components/SignUp/index.module.scss'

const Verification = () => {
  return <Paper className={authStyles.basePaper}>
    <Paper className={authStyles.inputPanel}>
      <Link className={styles.noDecoration} to='/signup'><Box className={cx(authStyles.backContainer, styles.mb10)}>
        <ArrowBackIcon className={cx(styles.mr2, styles.fs20)} />
        <Typography className={authStyles.backText}>Back</Typography>
      </Box></Link>
      <Typography className={cx(authStyles.authPageHeader, styles.mb7)}>Verification</Typography>
      <Chip label='We have sent a verification code to your email-hermes8527@gmmail.com' className={cx(authStyles.successMsg, styles.mb6, styles.p4)}></Chip>
      <Typography className={cx(authStyles.inputLabel, styles.mb3)}>Verification Code</Typography>
      <TextField placeholder='Enter verification code' className={cx(authStyles.inputField, styles.mb3)} variant='outlined' />
      <Box className={cx(styles.containerEnd, styles.mb12)}><MuiLink href='/signin' className={cx(authStyles.authLink, styles.textPrimary)}>Change Email</MuiLink></Box>
      <Link to='/signup/2fa'><Button className={cx(styles.primaryButton, styles.mb6)}>Submit</Button></Link>
    </Paper>
  </Paper>
}

export default Verification