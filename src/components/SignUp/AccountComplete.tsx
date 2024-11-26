import cx from 'classnames'
import { Paper, Typography, Button } from '@mui/material'
import { Link } from 'react-router-dom'

import styles from '../../styles/common.module.scss'
import authStyles from './index.module.scss'

const AccountComplete = () => {
  return <Paper className={authStyles.accountCompletePaper}>
    <Paper className={authStyles.accountCompletePanel}>
      <img src='/assets/images/party 1.png' className={styles.mb15} alt="Not Found" />
      <Typography className={cx(authStyles.authPageHeader, styles.mb7)}>Account Setup Complete</Typography>
      <Typography className={cx(authStyles.accountCompleteDescription, styles.mb12)}>Your account has been successfully created, and all the necessary security measures have been set up. You're now ready to explore and enjoy all the features our platform has to offer.</Typography>
      <Link to='/dashboard'><Button className={cx(styles.primaryButton, styles.mb6, styles.w60)}>Go to Dashboard</Button></Link>
    </Paper>
  </Paper>
}

export default AccountComplete