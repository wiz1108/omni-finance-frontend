import { Link } from 'react-router-dom'
import { Paper, Typography, Box, Chip, Button, Link as MuiLink, TextField } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import styles from '../../styles/common.module.scss'
import authStyles from '../SignUp/index.module.scss'

const Verification = () => {
  return <Paper variant='basePaper'>
    <Paper variant='inputPanel'>
      <Link className={styles.noDecoration} to='/signup'><Box className={`${authStyles.backContainer} ${styles.mb10}`}>
        <ArrowBackIcon className={`${styles.mr2} ${styles.fs20}`} />
        <Typography variant='backText'>Back</Typography>
      </Box></Link>
      <Typography variant='authPageHeader' className={styles.mb7}>Verification</Typography>
      <Chip variant='successMsg' label='We have sent a verification code to your email-hermes8527@gmmail.com' className={`${styles.mb6} ${styles.p4}`}></Chip>
      <Typography variant='inputLabel' className={styles.mb3}>Verification Code</Typography>
      <TextField placeholder='Enter verification code' className={`${authStyles.inputField} ${styles.mb3}`} variant='outlined' />
      <Box className={`${styles.containerEnd} ${styles.mb12}`}><MuiLink href='/signin' className={`${authStyles.authLink} ${styles.textPrimary}`}>Change Email</MuiLink></Box>
      <Link to='/signup/2fa'><Button variant='btnPrimary' className={styles.mb6}>Submit</Button></Link>
    </Paper>
  </Paper>
}

export default Verification