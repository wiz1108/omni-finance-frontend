import { Paper, Typography, Button } from '@mui/material'
import { Link } from 'react-router-dom'

import styles from '../../styles/common.module.scss'

const AccountComplete = () => {
  return <Paper variant='accountCompletePaper'>
    <Paper variant='accountCompletePanel'>
      <img src='/assets/images/party 1.png' className={styles.mb15} alt="Not Found" />
      <Typography variant='authPageHeader' className={styles.mb7}>Account Setup Complete</Typography>
      <Typography variant='accountCompleteDescription' className={styles.mb12}>Your account has been successfully created, and all the necessary security measures have been set up. You're now ready to explore and enjoy all the features our platform has to offer.</Typography>
      <Link to='/dashboard'><Button variant='btnPrimary' className={`${styles.mb6} ${styles.w60}`}>Go to Dashboard</Button></Link>
    </Paper>
  </Paper>
}

export default AccountComplete