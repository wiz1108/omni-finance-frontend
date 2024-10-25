import { Link } from 'react-router-dom'
import { Paper, Typography, FormControlLabel, Checkbox, Button, Link as MuiLink, InputAdornment, IconButton, TextField } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

import styles from '../styles/common.module.scss'

const SignUp = () => {
  return <Paper variant='basePaper'>
    <Paper variant='inputPanel'>
      <Typography variant='pageHeader' className={styles.mb12}>Sign Up</Typography>
      <Typography variant='inputLabel' className={styles.mb3}>Full Name</Typography>
      <TextField placeholder='Write name here' className={`${styles.inputField} ${styles.mb6}`} variant='outlined' />
      <Typography variant='inputLabel' className={styles.mb3}>Email</Typography>
      <TextField placeholder='Write email here' className={`${styles.inputField}`} variant='outlined' />
      <FormControlLabel control={<Checkbox />} label={
        <Typography variant='sendCodeDescription' >We'll send a verification code to your email address</Typography> // Adjust variant or fontSize here
      } className={styles.mb4} />
      <Typography variant='inputLabel' className={styles.mb3}>Phone Number</Typography>
      <TextField placeholder='Write phone no here' className={`${styles.inputField}`} variant='outlined' />
      <FormControlLabel control={<Checkbox />} label={
        <Typography variant='sendCodeDescription' >We'll send a verification code to your phone number</Typography> // Adjust variant or fontSize here
      } className={styles.mb4} />
      <Typography variant='inputLabel' className={styles.mb3}>Password</Typography>
      <TextField placeholder='Write password' type='password' className={`${styles.inputField} ${styles.mb6}`} slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position='end'>
              <IconButton edge='end'>
                <CheckCircleIcon className={styles.success} />
              </IconButton>
            </InputAdornment>
          ),
        },
      }} variant='outlined' />
      <Typography variant='inputLabel' className={styles.mb3}>Confirm Password</Typography>
      <TextField placeholder='Write password' type='password' className={`${styles.inputField} ${styles.mb10}`} slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position='end'>
              <IconButton edge='end'>
                <CheckCircleIcon className={styles.success} />
              </IconButton>
            </InputAdornment>
          ),
        },
      }} variant='outlined' />
      <Link to='/verification'><Button variant='btnPrimary' className={styles.mb6}>Continue</Button></Link>
      <Typography className={styles.textCenter} variant='passiveText'>Already have an account? <MuiLink href='/signin' className={styles.authLink}>Login</MuiLink></Typography>
    </Paper>
  </Paper>
}

export default SignUp