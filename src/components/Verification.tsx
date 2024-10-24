import { Link } from 'react-router-dom';
import { Paper, Typography, Box, Chip, FormControlLabel, Checkbox, Button, Link as MuiLink, InputAdornment, IconButton, TextField } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import styles from '../styles/common.module.scss'

const Verification = () => {
  return <Paper variant='basePaper'>
    <Paper variant='inputPanel'>
      <Link className={styles.noDecoration} to='/signup'><Box className={`${styles.backContainer} ${styles.mb10}`}>
        <ArrowBackIcon className={`${styles.mr2} ${styles.fs20}`} />
        <Typography variant='backText'>Back</Typography>
      </Box></Link>
      <Typography variant='pageHeader' className={styles.mb7}>Verification</Typography>
      <Chip variant='successMsg' label='We have sent a verification code to your email-hermes8527@gmmail.com' className={styles.mb6}></Chip>
      <Typography variant='inputLabel' className={styles.mb3}>Verification Code</Typography>
      <TextField placeholder='Enter verification code' className={`${styles.inputField} ${styles.mb3}`} variant='outlined' />
      <Box className={`${styles.changeEmailContainer} ${styles.mb12}`}><MuiLink href='/signin' className={`${styles.authLink} ${styles.textPrimary}`}>Change Email</MuiLink></Box>
      <Button variant='btnPrimary' className={styles.mb6} disabled>Submit</Button>
      {/* <Typography variant='inputLabel' className={styles.mb3}>Full Name</Typography>
      <TextField placeholder='Write name here' className={`${styles.inputField} ${styles.mb6}`} variant='outlined' />
      <Typography variant='inputLabel' className={styles.mb3}>Email</Typography>
      <TextField placeholder='Write email here' className={`${styles.inputField}`} variant='outlined' />
      <FormControlLabel control={<Checkbox />} label='We'll send a verification code to your email address' className={styles.mb4} />
      <Typography variant='inputLabel' className={styles.mb3}>Phone Number</Typography>
      <TextField placeholder='Write phone no here' className={`${styles.inputField}`} variant='outlined' />
      <FormControlLabel control={<Checkbox />} label='We'll send a verification code to your phone number' className={styles.mb4} />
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
      <Button variant='btnPrimary' className={styles.mb6}>Continue</Button>
      <Typography className={styles.textCenter} variant='passiveText'>Already have an account? <Link href='/signin' className={styles.authLink}>Login</Link></Typography> */}
    </Paper>
  </Paper >
}

export default Verification