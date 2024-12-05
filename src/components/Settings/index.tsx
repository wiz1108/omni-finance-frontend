import { useState } from "react"
import cx from "classnames"
import { Box, Button, FormControl, MenuItem, Select, Tab, Tabs, TextField, Typography } from "@mui/material"

import Switch from './Switch'
import ContrastTabs from './ContrastTabs'

import settingsStyles from './index.module.scss'
import styles from '../../styles/common.module.scss'
import { KeyboardArrowDown } from "@mui/icons-material"

const Settings = () => {
  const [tab, setTab] = useState(0)
  return <Box className={settingsStyles.container}>
    <Box className={settingsStyles.innerContainer}>
      <Typography className={settingsStyles.title}>Settings</Typography>
      <Tabs value={tab} onChange={(_e, val) => setTab(val)} aria-label="basic tabs example" className={settingsStyles.tabContainer}>
        <Tab label="Dashboard Settings" className={settingsStyles.tab} />
        <Tab label="Security Settings" className={settingsStyles.tab} />
      </Tabs>
      {
        tab === 0 ? <><Box className={settingsStyles.inputContainer}>
          <Typography className={settingsStyles.inputGroupLabel}>Account Setting</Typography>
          <Box className={cx(settingsStyles.inputRow, styles.mb5)}>
            <Box className={settingsStyles.inputColumn}>
              <Typography className={settingsStyles.inputLabel}>Username</Typography>
              <TextField placeholder='Enter Username' variant='outlined' className={styles.roundInput} />
            </Box>
            <Box className={settingsStyles.inputColumn}>
              <Typography className={settingsStyles.inputLabel}>Email</Typography>
              <TextField placeholder='Enter Email' variant='outlined' className={styles.roundInput} />
            </Box>
          </Box>
          <Box className={cx(settingsStyles.inputRow, styles.mb10)}>
            <Box className={settingsStyles.inputColumn}>
              <Typography className={settingsStyles.inputLabel}>Phone number</Typography>
              <TextField placeholder='Enter phone number' variant='outlined' className={styles.roundInput} />
            </Box>
            <Box className={settingsStyles.inputColumn}>
              <Typography className={settingsStyles.inputLabel}>Password</Typography>
              <TextField placeholder='Enter Password' variant='outlined' className={styles.roundInput} />
            </Box>
          </Box>
          <Box className={styles.containerEnd}>
            <Button variant='contained' className={settingsStyles.editButton}>Edit Profile</Button>
          </Box>
        </Box>
          <Box className={settingsStyles.inputContainer}>
            <Typography className={settingsStyles.inputGroupLabel}>Security</Typography>
            <Box className={settingsStyles.securityRow}>
              <Box className={settingsStyles.securityContainer}>
                <img src='/assets/icons/secure.png' width={40} height={40} alt='Not Found' className={settingsStyles.securityImage} />
                <Box className={settingsStyles.textContainer}>
                  <Typography className={settingsStyles.securityTitle}>Manage 2FA</Typography>
                  <Typography className={settingsStyles.securityDescription}>Configure your 2FA for login and other authentication</Typography>
                </Box>
                <Switch />
              </Box>
              <Box className={settingsStyles.securityContainer}>
                <img src='/assets/icons/biometric.png' width={40} height={40} alt='Not Found' className={settingsStyles.securityImage} />
                <Box className={settingsStyles.textContainer}>
                  <Typography className={settingsStyles.securityTitle}>Biometric Login</Typography>
                  <Typography className={settingsStyles.securityDescription}>Configure your 2FA for login and other authentication</Typography>
                </Box>
                <Switch />
              </Box>
            </Box>
          </Box>
          <Box className={settingsStyles.inputContainer}>
            <Typography className={settingsStyles.inputGroupLabel}>Display Preferences</Typography>
            <Box className={settingsStyles.securityContainer}>
              <img src='/assets/icons/contrast.png' width={40} height={40} alt='Not Found' className={settingsStyles.securityImage} />
              <Box className={settingsStyles.textContainer}>
                <Typography className={settingsStyles.securityTitle}>Theme (Light)</Typography>
                <Typography className={settingsStyles.securityDescription}>Toggle dark and light mode based on your need</Typography>
              </Box>
              <ContrastTabs labels={['Dark', 'Light']} />
            </Box>
          </Box></> : <>
          <Box className={cx(settingsStyles.securitySettingContainer, styles.mb7)}>
            <Typography className={settingsStyles.securitySettingTitle}>Two-Factor Authentication</Typography>
            <Box className={settingsStyles.securityDetailContainer}>
              <Box className={settingsStyles.securityTitleContainer}>
                <Box className={settingsStyles.securityImageContainer}>
                  <img src='/assets/icons/contrast.png' width={40} height={40} alt='Not Found' />
                  <Box className={settingsStyles.securityTitleWrapper}>
                    <Typography className={settingsStyles.securityItemTitle}>Two-Factor Authentication On</Typography>
                    <Typography className={settingsStyles.securityItemDescription}>Toggle dark and light mode based on your need</Typography>
                  </Box>
                </Box>
                <Switch />
              </Box>
              <Box className={cx(settingsStyles.settingOptionContainer, styles.mb3)}>
                <Typography className={settingsStyles.settingOptionLabel}>Email Verification</Typography>
                <FormControl variant="standard" sx={{ minWidth: 120 }}>
                  {/* <InputLabel id="demo-simple-select-standard-label">Age</InputLabel> */}
                  <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    defaultValue='en'
                    inputProps={{ 'aria-label': 'Without label' }}
                    IconComponent={KeyboardArrowDown}
                    sx={{
                      'backgroundColor': 'white',
                      'padding': '4px 8px',
                      'borderRadius': '6px',
                      '&:before': { borderBottom: 'none' },  // Remove default underline
                      '&:after': { borderBottom: 'none' },   // Remove focused underline
                      '&:hover:not(.Mui-disabled):before': { borderBottom: 'none' }, // Remove hover underline
                    }}
                    className={styles.languageSelect}
                    renderValue={(selected) => {
                      return (
                        <Box className={settingsStyles.languageItem}>
                          {selected === 'en' ? 'Enabled' : 'Disabled'}
                        </Box>
                      );
                    }}
                  >
                    <MenuItem value='en' className={settingsStyles.languageItem}>Enabled</MenuItem>
                    <MenuItem value='ds' className={settingsStyles.languageItem}>Disabled</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box className={settingsStyles.settingOptionContainer}>
                <Typography className={settingsStyles.settingOptionLabel}>SMS Verification</Typography>
                <FormControl variant="standard" sx={{ minWidth: 120 }}>
                  {/* <InputLabel id="demo-simple-select-standard-label">Age</InputLabel> */}
                  <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    defaultValue='en'
                    inputProps={{ 'aria-label': 'Without label' }}
                    IconComponent={KeyboardArrowDown}
                    sx={{
                      'backgroundColor': 'white',
                      'padding': '4px 8px',
                      'borderRadius': '6px',
                      '&:before': { borderBottom: 'none' },  // Remove default underline
                      '&:after': { borderBottom: 'none' },   // Remove focused underline
                      '&:hover:not(.Mui-disabled):before': { borderBottom: 'none' }, // Remove hover underline
                    }}
                    className={styles.languageSelect}
                    renderValue={(selected) => {
                      return (
                        <Box className={settingsStyles.languageItem}>
                          {selected === 'en' ? 'Enabled' : 'Disabled'}
                        </Box>
                      );
                    }}
                  >
                    <MenuItem value='en' className={settingsStyles.languageItem}>Enabled</MenuItem>
                    <MenuItem value='ds' className={settingsStyles.languageItem}>Disabled</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Box>
          <Box className={settingsStyles.securitySettingContainer}>
            <Typography className={settingsStyles.securitySettingTitle}>Biometric Login</Typography>
            <Box className={settingsStyles.securityDetailContainer}>
              <Box className={settingsStyles.securityTitleContainer}>
                <Box className={settingsStyles.securityImageContainer}>
                  <img src='/assets/icons/contrast.png' width={40} height={40} alt='Not Found' />
                  <Box className={settingsStyles.securityTitleWrapper}>
                    <Typography className={settingsStyles.securityItemTitle}>Biometric Login On</Typography>
                    <Typography className={settingsStyles.securityItemDescription}>Toggle dark and light mode based on your need</Typography>
                  </Box>
                </Box>
                <Switch />
              </Box>
              <Box className={cx(settingsStyles.settingOptionContainer, styles.mb3)}>
                <Typography className={settingsStyles.settingOptionLabel}>Biometric Login</Typography>
                <FormControl variant="standard" sx={{ minWidth: 120 }}>
                  {/* <InputLabel id="demo-simple-select-standard-label">Age</InputLabel> */}
                  <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    defaultValue='en'
                    inputProps={{ 'aria-label': 'Without label' }}
                    IconComponent={KeyboardArrowDown}
                    sx={{
                      'backgroundColor': 'white',
                      'padding': '4px 8px',
                      'borderRadius': '6px',
                      '&:before': { borderBottom: 'none' },  // Remove default underline
                      '&:after': { borderBottom: 'none' },   // Remove focused underline
                      '&:hover:not(.Mui-disabled):before': { borderBottom: 'none' }, // Remove hover underline
                    }}
                    className={styles.languageSelect}
                    renderValue={(selected) => {
                      return (
                        <Box className={settingsStyles.languageItem}>
                          {selected === 'en' ? 'Enabled' : 'Disabled'}
                        </Box>
                      );
                    }}
                  >
                    <MenuItem value='en' className={settingsStyles.languageItem}>Enabled</MenuItem>
                    <MenuItem value='ds' className={settingsStyles.languageItem}>Disabled</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box className={settingsStyles.settingOptionContainer}>
                <Typography className={settingsStyles.settingOptionLabel}>Face Recognition</Typography>
                <FormControl variant="standard" sx={{ minWidth: 120 }}>
                  {/* <InputLabel id="demo-simple-select-standard-label">Age</InputLabel> */}
                  <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    defaultValue='en'
                    inputProps={{ 'aria-label': 'Without label' }}
                    IconComponent={KeyboardArrowDown}
                    sx={{
                      'backgroundColor': 'white',
                      'padding': '4px 8px',
                      'borderRadius': '6px',
                      '&:before': { borderBottom: 'none' },  // Remove default underline
                      '&:after': { borderBottom: 'none' },   // Remove focused underline
                      '&:hover:not(.Mui-disabled):before': { borderBottom: 'none' }, // Remove hover underline
                    }}
                    className={styles.languageSelect}
                    renderValue={(selected) => {
                      return (
                        <Box className={settingsStyles.languageItem}>
                          {selected === 'en' ? 'Enabled' : 'Disabled'}
                        </Box>
                      );
                    }}
                  >
                    <MenuItem value='en' className={settingsStyles.languageItem}>Enabled</MenuItem>
                    <MenuItem value='ds' className={settingsStyles.languageItem}>Disabled</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Box>
        </>
      }
    </Box>
  </Box>
}

export default Settings