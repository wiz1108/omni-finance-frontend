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
    </Paper>
  </Paper >
}

export default Verification