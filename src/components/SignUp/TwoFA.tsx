import { Link } from 'react-router-dom'
import cx from 'classnames'
import { Paper, Typography, Box, Button } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import PrimarySwitch from '@/components/common/Switch'

import styles from '@/styles/common.module.scss'
import authStyles from '@/components/SignUp/index.module.scss'

const TwoFA = () => {
  return <Paper className={authStyles.basePaper}>
    <Paper className={authStyles.inputPanel}>
      <Box className={cx(styles.containerBetween, styles.mb10)}>
        <Link className={styles.noDecoration} to='/signup/verification'>
          <Box className={authStyles.backContainer}>
            <ArrowBackIcon className={cx(styles.mr2, styles.fs20)} />
            <Typography className={authStyles.backText}>Back</Typography>
          </Box>
        </Link>
        <Typography className={authStyles.skipText}>Skip</Typography>
      </Box>
      <Typography className={cx(authStyles.authPageHeader, styles.mb12)}>Set up 2 Factor Authentication</Typography>
      <Typography className={cx(authStyles.authNote, styles.mb8)}>Choose how you want the security codes sent to you.</Typography>
      <Typography className={cx(authStyles.tfaLabel, styles.mb4)}>Phone Number Authentication</Typography>
      <Box className={cx(authStyles.tfaContainerBetween, styles.mb10)}>
        <Typography className={authStyles.tfaDescription}>We will send the log in codes to the number you already provided.</Typography>
        <PrimarySwitch />
      </Box>
      <Typography className={cx(authStyles.tfaLabel, styles.mb4)}>Email Authentication</Typography>
      <Box className={cx(authStyles.tfaContainerBetween, styles.mb10)}>
        <Typography className={authStyles.tfaDescription}>We wil lsend the log in codes to the email you already provided.</Typography>
        <PrimarySwitch />
      </Box>
      <Link to='/signup/bio-setup'><Button className={cx(styles.primaryButton, styles.mb6)}>Set Up</Button></Link>
    </Paper>
  </Paper>
}

export default TwoFA