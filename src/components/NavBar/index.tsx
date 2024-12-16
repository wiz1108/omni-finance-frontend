import { useLocation } from "react-router-dom"
import { Badge, Box, Divider, FormControl, IconButton, InputAdornment, MenuItem, Select, TextField } from "@mui/material"
import { Language, KeyboardArrowDown, NotificationsOutlined } from "@mui/icons-material"

import styles from '../../styles/common.module.scss'
import navBarStyles from './index.module.scss'

const NavBar = () => {
  const { pathname } = useLocation()
  return (pathname.startsWith('/login') || pathname.startsWith('/signup')) ? <></> : <Box className={navBarStyles.navBar}>
    <Box className={navBarStyles.logoPanel}>
      <img src='/assets/images/logo.png' alt='Not Found' />
      Omni Finance
    </Box>
    <Box className={navBarStyles.rightNavPanel}>
      <TextField placeholder='Search here' className={`${navBarStyles.searchBox} ${styles.mr12}`} variant='outlined' slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <img src='/assets/icons/search.png' alt='Not Found' />
            </InputAdornment>
          ),
        },
      }} sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
        },
      }} />
      <FormControl variant="standard" className={styles.mr10} sx={{ m: 1, minWidth: 120 }}>
        {/* <InputLabel id="demo-simple-select-standard-label">Age</InputLabel> */}
        <Select
          labelId="demo-simple-select-standard-label"
          id="demo-simple-select-standard"
          defaultValue='en'
          inputProps={{ 'aria-label': 'Without label' }}
          IconComponent={KeyboardArrowDown}
          sx={{
            '&:before': { borderBottom: 'none' },  // Remove default underline
            '&:after': { borderBottom: 'none' },   // Remove focused underline
            '&:hover:not(.Mui-disabled):before': { borderBottom: 'none' }, // Remove hover underline
          }}
          className={styles.languageSelect}
          renderValue={(selected) => {
            return (
              <Box className={navBarStyles.languageItem}>
                <Language className={navBarStyles.languageIcon} />
                {selected === 'en' ? 'English' : selected === 'es' ? 'Spanish' : selected === 'pr' ? 'Portugal' : ''}
              </Box>
            );
          }}
        >
          <MenuItem value='en' className={navBarStyles.languageItem}><Language className={navBarStyles.languageIcon} />English</MenuItem>
          <MenuItem value='es' className={navBarStyles.languageItem}><Language className={navBarStyles.languageIcon} />Spanish</MenuItem>
          <MenuItem value='pr' className={navBarStyles.languageItem}><Language className={navBarStyles.languageIcon} />Portuguese</MenuItem>
        </Select>
      </FormControl>
      <IconButton
        size="large"
        aria-label="show 17 new notifications"
        color="inherit"
        className={styles.mr30px}
      >
        <Badge badgeContent='' color="primary" sx={{
          '& .MuiBadge-badge': {
            minWidth: '12px',   // Set the minimum width to 12px
            height: '12px',     // Set the height to 12px
            fontSize: '0.6rem', // Adjust font size to fit in the badge
            padding: '0',       // Remove any padding
          },
        }}>
          <NotificationsOutlined />
        </Badge>
      </IconButton>
      <Divider orientation="vertical" flexItem className={`${styles.mr5} ${navBarStyles.divider}`} />
      <img src='/assets/images/profile.png' alt='Not Found' width={44} height={44} className={navBarStyles.profileImage} />
    </Box>
  </Box >
}

export default NavBar