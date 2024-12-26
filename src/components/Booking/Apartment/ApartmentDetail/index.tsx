import { useState } from 'react'
import { Link } from 'react-router-dom'
import cx from 'classnames'
import { Box, Button, InputAdornment, TextField, Typography } from '@mui/material'
import { ArrowBack } from '@mui/icons-material'

import ApartmentItem from '../ApartmentItem'
import DetailModal from '../DetailModal'
import PaymentAmountModal from '../PaymentAmountModal'
import PaymentModal from '../PaymentModal'
import ConfirmationModal from '../ConfirmationModal'
import CompleteModal from '../CompleteModal'

import detailStyles from '../ApartmentDetail/index.module.scss'
import apartmentStyles from '../index.module.scss'
import bookingStyles from '@/components/Booking/index.module.scss'
import styles from '@/styles/common.module.scss'

const ApartmentDetail = () => {
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [showAmountModal, setShowAmountModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)
  const [showCompleteModal, setShowCompleteModal] = useState(false)

  return <Box className={apartmentStyles.container}>
    <Box className={apartmentStyles.topContainer}>
      <Box className={styles.container}>
        <Link to='/booking' className={apartmentStyles.backContainer}>
          <ArrowBack className={cx(styles.mr2, styles.fs20)} />
          <Typography className={apartmentStyles.backText}>Back</Typography>
        </Link>
        <Typography className={apartmentStyles.title}>Flight Apartment</Typography>
      </Box>
      <TextField placeholder='Search here' className={bookingStyles.searchBox} variant='outlined' slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position='start'>
              <img src='/assets/icons/search.png' alt='Not Found' />
            </InputAdornment>
          ),
        },
      }} sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
          backgroundColor: 'white'
        },
      }} />
    </Box>
    <Box className={detailStyles.aptDetailContainer}>
      <Box className={detailStyles.aptInfoContainer}>
        <img src='/assets/images/apartment.jpg' className={cx(apartmentStyles.aptImage, styles.mb6)} />
        <Box className={detailStyles.aptDetailInfoContainer}>
          <Box>
            <Typography className={detailStyles.aptName}>Pan Pacific Apartment</Typography>
            <Box className={detailStyles.locationContainer}>
              <img src='/assets/icons/location.png' />
              <Typography className={detailStyles.locationLabel}>Karwan Bazar, Dhaka 1212</Typography>
            </Box>
            <Box className={detailStyles.starContainer}>
              <img src='/assets/icons/star.png' />
              <img src='/assets/icons/star.png' />
              <img src='/assets/icons/star.png' />
              <img src='/assets/icons/star.png' />
            </Box>
            <Typography className={detailStyles.description}>To get a budget friendly apartment, there is this amazing 1200 Square Feet apartment.This beautifully designed room has a king-size bed with sumptuous bed linen ensuring a great night's sleep. TV is complemented by luxurious products in our bespoke signature scent. The rooms of this category are Non-View with the features of Full Blackout & outside Noise-free due to their location in the middle of the building.</Typography>
            <Typography className={detailStyles.facilitiesLabel}>Facilities</Typography>
            <Box className={detailStyles.infoContainer}>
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
          </Box>
          <Typography className={detailStyles.price}>$120</Typography>
        </Box>
      </Box>
      <Box className={detailStyles.aptMapContainer}>
        <Box className={detailStyles.mapBox}>
          <Typography>This is Map</Typography>
        </Box>
        <Button variant='contained' className={detailStyles.bookNowButton} onClick={() => setShowDetailModal(true)}>Book Now</Button>
      </Box>
    </Box>
    <Typography className={detailStyles.relatedLabel}>Related Apartment</Typography>
    <Box className={apartmentStyles.listRow}>
      <ApartmentItem />
      <ApartmentItem />
      <ApartmentItem />
      <ApartmentItem />
    </Box>
    <DetailModal open={showDetailModal} onClose={() => setShowDetailModal(false)} onSubmit={() => {
      setShowDetailModal(false)
      setShowAmountModal(true)
    }} />
    <PaymentAmountModal open={showAmountModal} onClose={() => setShowAmountModal(false)} onSubmit={() => {
      setShowAmountModal(false)
      setShowPaymentModal(true)
    }} />
    <PaymentModal open={showPaymentModal} onClose={() => setShowPaymentModal(false)} onSubmit={() => {
      setShowPaymentModal(false)
      setShowConfirmationModal(true)
    }} />
    <ConfirmationModal open={showConfirmationModal} onClose={() => setShowConfirmationModal(false)} onSubmit={() => {
      setShowConfirmationModal(false)
      setShowCompleteModal(true)
    }} />
    <CompleteModal open={showCompleteModal} onClose={() => setShowCompleteModal(false)} />
  </Box>
}

export default ApartmentDetail