import { Link } from 'react-router-dom'
import { Paper, Typography, Button, Link as MuiLink, InputAdornment, TextField } from '@mui/material'

import CheckBox from '../common/CheckBox'

import styles from '../../styles/common.module.scss'
import authStyles from '../SignUp/index.module.scss'

const SignUp = () => {
  return <Paper variant='basePaper'>
    <Paper variant='inputPanel'>
      <Typography variant='authPageHeader' className={styles.mb12}>Sign Up</Typography>
      <Typography variant='inputLabel' className={styles.mb3}>Full Name</Typography>
      <TextField placeholder='Write name here' className={`${authStyles.inputField} ${styles.mb6}`} variant='outlined' />
      <Typography variant='inputLabel' className={styles.mb3}>Email</Typography>
      <TextField placeholder='Write email here' className={`${authStyles.inputField} ${styles.mb2}`} variant='outlined' />
      <CheckBox label="We'll send a verification code to your email address" className={styles.mb6} />
      <Typography variant='inputLabel' className={styles.mb3}>Phone Number</Typography>
      <TextField placeholder='Write phone no here' className={`${authStyles.inputField} ${styles.mb2}`} variant='outlined' />
      <CheckBox label="We'll send a verification code to your phone number" className={styles.mb6} />
      <Typography variant='inputLabel' className={styles.mb3}>Password</Typography>
      <TextField placeholder='Write password' type='password' className={`${authStyles.inputField} ${styles.mb6}`} slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position='end'>
              <img src='/assets/icons/okay.png' alt="Not Found" />
            </InputAdornment>
          ),
        },
      }} variant='outlined' />
      <Typography variant='inputLabel' className={styles.mb3}>Confirm Password</Typography>
      <TextField placeholder='Write password' type='password' className={`${authStyles.inputField} ${styles.mb10}`} slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position='end'>
              <img src='/assets/icons/okay.png' alt="Not Found" />
            </InputAdornment>
          ),
        },
      }} variant='outlined' />
      <Link to='/signup/verification'><Button variant='btnPrimary' className={styles.mb6}>Continue</Button></Link>
      <Typography className={styles.textCenter} variant='passiveText'>Already have an account? <MuiLink href='/login' className={authStyles.authLink}>Login</MuiLink></Typography>
    </Paper>
  </Paper>
}

export default SignUp