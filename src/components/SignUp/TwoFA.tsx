import { Link } from 'react-router-dom'
import { Paper, Typography, Box, Button } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import PrimarySwitch from '../common/Switch'

import styles from '../../styles/common.module.scss'
import authStyles from '../SignUp/index.module.scss'

const TwoFA = () => {
  return <Paper variant='basePaper'>
    <Paper variant='inputPanel'>
      <Box className={`${styles.containerBetween} ${styles.mb10}`}>
        <Link className={styles.noDecoration} to='/signup/verification'>
          <Box className={authStyles.backContainer}>
            <ArrowBackIcon className={`${styles.mr2} ${styles.fs20}`} />
            <Typography variant='backText'>Back</Typography>
          </Box>
        </Link>
        <Typography variant='skipText'>Skip</Typography>
      </Box>
      <Typography variant='authPageHeader' className={styles.mb12}>Set up 2 Factor Authentication</Typography>
      <Typography variant='authNote' className={styles.mb8}>Choose how you want the security codes sent to you.</Typography>
      <Typography variant='tfaLabel' className={styles.mb4}>Phone Number Authentication</Typography>
      <Box className={`${authStyles.tfaContainerBetween} ${styles.mb10}`}>
        <Typography variant='tfaDescription'>We will send the log in codes to the number you already provided.</Typography>
        <PrimarySwitch />
      </Box>
      <Typography variant='tfaLabel' className={styles.mb4}>Email Authentication</Typography>
      <Box className={`${authStyles.tfaContainerBetween} ${styles.mb10}`}>
        <Typography variant='tfaDescription'>We wil lsend the log in codes to the email you already provided.</Typography>
        <PrimarySwitch />
      </Box>
      <Link to='/signup/bio-setup'><Button variant='btnPrimary' className={styles.mb6}>Set Up</Button></Link>
    </Paper>
  </Paper>
}

export default TwoFA