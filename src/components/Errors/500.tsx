import { Link } from "react-router-dom"
import { Box, Button, Typography } from "@mui/material"

import errorStyles from './index.module.scss'
import styles from '../../styles/common.module.scss'

const Error = () => <Box className={errorStyles.container}>
  <img src='/assets/images/errors/500.png' width={447} height={400} className={styles.mb12} />
  <Typography className={errorStyles.errorTitle}>500 - Internal Server Error</Typography>
  <Typography className={errorStyles.errorDescription}>Something went wrong on our end. We're working to fix it</Typography>
  <Link to='/dashboard'><Button className={errorStyles.button}>Go Back to Homepage</Button></Link>
</Box>

export default Error