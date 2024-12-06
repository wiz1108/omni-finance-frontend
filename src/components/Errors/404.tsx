import { Link } from "react-router-dom"
import { Box, Button, Typography } from "@mui/material"

import errorStyles from './index.module.scss'
import styles from '../../styles/common.module.scss'

const NotFound = () => <Box className={errorStyles.container}>
  <img src='/assets/images/errors/404.png' width={447} height={400} className={styles.mb12} />
  <Typography className={errorStyles.errorTitle}>OOPS! PAGE NOT FOUND</Typography>
  <Typography className={errorStyles.errorDescription}>Maybe it was removed, renamed, or never existed in the first place</Typography>
  <Link to='/dashboard'><Button className={errorStyles.button}>Go Back to Homepage</Button></Link>
</Box>

export default NotFound