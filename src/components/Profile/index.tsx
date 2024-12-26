import { useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'
import cx from 'classnames'

import profileStyles from './index.module.scss'
import authStyles from '@/components/SignUp/index.module.scss'
import styles from '@/styles/common.module.scss'

const Profile = () => {
  const [editName, setEditName] = useState(false)
  const [editPersonal, setEditPersonal] = useState(false)
  const [editSecurity, setEditSecurity] = useState(false)

  return <Box className={profileStyles.container}>
    <Typography className={profileStyles.title}>Profile</Typography>
    {
      editName ? <Box className={cx(profileStyles.panel, profileStyles.namePanel)}>
        <Box className={profileStyles.namePhotoWrapper}>
          <img src='/assets/images/profile.png' width={80} height={80} className={profileStyles.profileImage} />
          <Box className={profileStyles.nameWrapper}>
            <Typography className={profileStyles.nameLabel}>Name</Typography>
            <TextField placeholder='Write name here' variant='outlined' className={authStyles.inputField} />
          </Box>
        </Box>
        <Button variant='contained' className={profileStyles.saveButton} onClick={() => setEditName(false)}>
          Save
        </Button>
      </Box> : <Box className={cx(profileStyles.panel, profileStyles.namePanel)}>
        <Box className={profileStyles.namePhotoWrapper}>
          <img src='/assets/images/profile.png' width={80} height={80} className={profileStyles.profileImage} />
          <Box className={profileStyles.nameWrapper}>
            <Typography className={profileStyles.name}>Nicholas Swatz</Typography>
            <Typography className={profileStyles.id}>#ERD246534</Typography>
          </Box>
        </Box>
        <Button variant='outlined' className={profileStyles.editButton} onClick={() => setEditName(true)}>
          <img src='/assets/icons/edit-square.png' width={20} height={20} className={styles.mr2} />
          Edit
        </Button>
      </Box>
    }
    <Box className={profileStyles.panel}>
      <Box className={profileStyles.panelHeader}>
        <Typography className={profileStyles.panelTitle}>Personal Information</Typography>
        {
          !editPersonal && <Button variant='outlined' className={profileStyles.editButton} onClick={() => setEditPersonal(true)}>
            <img src='/assets/icons/edit-square.png' width={20} height={20} className={styles.mr2} />
            Edit
          </Button>
        }
      </Box>
      <Box className={profileStyles.panelBody}>
        {
          editPersonal ? <Box className={profileStyles.panelEditItem}>
            <Typography className={profileStyles.editPanelLabel}>Email</Typography>
            <TextField placeholder='Write email here' variant='outlined' className={authStyles.inputField} />
          </Box> : <Box className={profileStyles.panelItem}>
            <Box className={profileStyles.iconContainer}>
              <img src='/assets/icons/profile/message.png' width={24} height={24} alt='Not Found' />
            </Box>
            <Box className={profileStyles.panelValues}>
              <Typography className={profileStyles.panelLabel}>Email</Typography>
              <Typography className={profileStyles.panelValue}>demo@example.com</Typography>
            </Box>
          </Box>
        }
        {
          editPersonal ? <Box className={profileStyles.panelEditItem}>
            <Typography className={profileStyles.editPanelLabel}>Phone</Typography>
            <TextField placeholder='Write phone number here' variant='outlined' className={authStyles.inputField} />
          </Box> : <Box className={profileStyles.panelItem}>
            <Box className={profileStyles.iconContainer}>
              <img src='/assets/icons/profile/call.png' width={24} height={24} alt='Not Found' />
            </Box>
            <Box className={profileStyles.panelValues}>
              <Typography className={profileStyles.panelLabel}>Phone</Typography>
              <Typography className={profileStyles.panelValue}>+1 (234) 567-7890</Typography>
            </Box>
          </Box>
        }
      </Box>
      <Box className={profileStyles.panelBody}>
        {
          editPersonal ? <Box className={profileStyles.panelEditItem}>
            <Typography className={profileStyles.editPanelLabel}>Location</Typography>
            <TextField placeholder='Write location here' variant='outlined' className={authStyles.inputField} />
          </Box> : <Box className={profileStyles.panelItem}>
            <Box className={profileStyles.iconContainer}>
              <img src='/assets/icons/profile/location.png' width={24} height={24} alt='Not Found' />
            </Box>
            <Box className={profileStyles.panelValues}>
              <Typography className={profileStyles.panelLabel}>Location</Typography>
              <Typography className={profileStyles.panelValue}>New York, US</Typography>
            </Box>
          </Box>
        }
      </Box>
      {
        editPersonal && <Box className={styles.fullWidth}>
          <Button variant='contained' className={profileStyles.saveButton} onClick={() => setEditPersonal(false)}>
            Save
          </Button>
        </Box>
      }
    </Box>
    <Box className={profileStyles.panel}>
      <Box className={profileStyles.panelHeader}>
        <Typography className={profileStyles.panelTitle}>Account Security</Typography>
        {
          !editSecurity && <Button variant='outlined' className={profileStyles.editButton} onClick={() => setEditSecurity(true)}>
            <img src='/assets/icons/edit-square.png' width={20} height={20} className={styles.mr2} />
            Edit
          </Button>
        }
      </Box>
      <Box className={profileStyles.panelBody}>
        {
          editSecurity ? <Box className={profileStyles.panelEditItem}>
            <Typography className={profileStyles.editPanelLabel}>Password</Typography>
            <TextField placeholder='Write password here' variant='outlined' className={authStyles.inputField} />
          </Box> : <Box className={profileStyles.panelItem}>
            <Box className={profileStyles.iconContainer}>
              <img src='/assets/icons/profile/key.png' width={24} height={24} alt='Not Found' />
            </Box>
            <Box className={profileStyles.panelValues}>
              <Typography className={profileStyles.panelLabel}>Password</Typography>
              <Typography className={profileStyles.panelValue}>demo@example.com</Typography>
            </Box>
          </Box>
        }
        {
          editSecurity ? <Box className={profileStyles.panelEditItem}>
            <Typography className={profileStyles.editPanelLabel}>Biometric</Typography>
            <TextField placeholder='Write biometric here' variant='outlined' className={authStyles.inputField} />
          </Box> : <Box className={profileStyles.panelItem}>
            <Box className={profileStyles.iconContainer}>
              <img src='/assets/icons/profile/fingerprint.png' width={24} height={24} alt='Not Found' />
            </Box>
            <Box className={profileStyles.panelValues}>
              <Typography className={profileStyles.panelLabel}>Biometric</Typography>
              <Typography className={profileStyles.panelValue}>Profile 1</Typography>
            </Box>
          </Box>
        }
      </Box>
      {
        editSecurity && <Box className={styles.fullWidth}>
          <Button variant='contained' className={profileStyles.saveButton} onClick={() => setEditSecurity(false)}>
            Save
          </Button>
        </Box>
      }
    </Box>
    <Box className={profileStyles.panel}>
      <Typography className={profileStyles.panelTitle}>Login</Typography>
      <Box className={profileStyles.loginLog}>
        <Box className={profileStyles.namePhotoWrapper}>
          <img src='/assets/images/profile.png' width={60} height={60} className={profileStyles.profileImage} />
          <Box className={profileStyles.logWrapper}>
            <Typography className={profileStyles.logTitle}>Nicholas Swatz</Typography>
            <Typography className={profileStyles.logContent}>#ERD246534</Typography>
          </Box>
        </Box>
        <Typography className={profileStyles.logTime}>15 Nov 2024 | 3:27 AM</Typography>
      </Box>
      <Box className={profileStyles.loginLog}>
        <Box className={profileStyles.namePhotoWrapper}>
          <img src='/assets/images/profile.png' width={60} height={60} className={profileStyles.profileImage} />
          <Box className={profileStyles.logWrapper}>
            <Typography className={profileStyles.logTitle}>Nicholas Swatz</Typography>
            <Typography className={profileStyles.logContent}>#ERD246534</Typography>
          </Box>
        </Box>
        <Typography className={profileStyles.logTime}>15 Nov 2024 | 3:27 AM</Typography>
      </Box>
      <Box className={profileStyles.loginLog}>
        <Box className={profileStyles.namePhotoWrapper}>
          <img src='/assets/images/profile.png' width={60} height={60} className={profileStyles.profileImage} />
          <Box className={profileStyles.logWrapper}>
            <Typography className={profileStyles.logTitle}>Nicholas Swatz</Typography>
            <Typography className={profileStyles.logContent}>#ERD246534</Typography>
          </Box>
        </Box>
        <Typography className={profileStyles.logTime}>15 Nov 2024 | 3:27 AM</Typography>
      </Box>
      <Box className={profileStyles.loginLog}>
        <Box className={profileStyles.namePhotoWrapper}>
          <img src='/assets/images/profile.png' width={60} height={60} className={profileStyles.profileImage} />
          <Box className={profileStyles.logWrapper}>
            <Typography className={profileStyles.logTitle}>Nicholas Swatz</Typography>
            <Typography className={profileStyles.logContent}>#ERD246534</Typography>
          </Box>
        </Box>
        <Typography className={profileStyles.logTime}>15 Nov 2024 | 3:27 AM</Typography>
      </Box>
    </Box>
  </Box>
}

export default Profile