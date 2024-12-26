import { Box, Button, Typography } from '@mui/material'

import apartmentStyles from './index.module.scss'

const ApartmentItem = () => <Box className={apartmentStyles.apartmentContainer}>
  <img src='/assets/images/apartment.jpg' className={apartmentStyles.aptImage} />
  <Typography className={apartmentStyles.aptName}>Pan Pacific Apartment</Typography>
  <Box className={apartmentStyles.aptLocationContainer}>
    <img src='/assets/icons/location.png' />
    <Typography className={apartmentStyles.aptLocationLabel}>Karwan Bazar, Dhaka 1212</Typography>
  </Box>
  <Box className={apartmentStyles.starContainer}>
    <img src='/assets/icons/star.png' />
    <img src='/assets/icons/star.png' />
    <img src='/assets/icons/star.png' />
    <img src='/assets/icons/star.png' />
    <img src='/assets/icons/star.png' />
  </Box>
  <Typography className={apartmentStyles.description}>To get a budget friendly apartment, there is this amazing 1200 Square Feet apartment.</Typography>
  <Box className={apartmentStyles.infoContainer}>
    <Box className={apartmentStyles.infoItem}>
      <img src='/assets/icons/house.png' />
      <Typography className={apartmentStyles.infoLabel}>2 Bedroom</Typography>
    </Box>
    <Box className={apartmentStyles.infoItem}>
      <img src='/assets/icons/2 User.png' />
      <Typography className={apartmentStyles.infoLabel}>3 People</Typography>
    </Box>
    <Box className={apartmentStyles.infoItem}>
      <img src='/assets/icons/format-square.png' />
      <Typography className={apartmentStyles.infoLabel}>1200 sqft</Typography>
    </Box>
  </Box>
  <Button className={apartmentStyles.bookButton} variant='contained'>Book Now</Button>
</Box>

export default ApartmentItem