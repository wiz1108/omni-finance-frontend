import { useState } from 'react'
import { Link } from 'react-router-dom'
import cx from 'classnames'
import { Box, Button, InputAdornment, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import { ArrowBack, KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'

import PassengerDetailModal from './PassengerDetailModal'
import PaymentAmountModal from './PaymentAmountModal'
import ConfirmationModal from './ConfirmationModal'
import SearchSelect from '@/components/Trading/TransactionHistory/SearchSelect'
import PaymentModal from '@/components/Dashboard/PaymentModal'
import CompleteModal from '@/components/Payments/CompleteModal'

import flightStyles from './index.module.scss'
import bookingStyles from '@/components/Booking/index.module.scss'
import styles from '@/styles/common.module.scss'

const FlightBooking = () => {
  const [departure, setDeparture] = useState('Cape Town')
  const [passenger, setPassenger] = useState('1')
  const [flightClass, setFlightClass] = useState('Economy')
  const [showPassengerDetailModal, setShowPassengerDetailModal] = useState(false)
  const [showPaymentAmountModal, setShowPaymentAmountModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)
  const [showCompleteModal, setShowCompleteModal] = useState(false)

  return <Box className={flightStyles.container}>
    <Box className={flightStyles.topContainer}>
      <Box className={styles.container}>
        <Link to='/booking' className={flightStyles.backContainer}>
          <ArrowBack className={cx(styles.mr2, styles.fs20)} />
          <Typography className={flightStyles.backText}>Back</Typography>
        </Link>
        <Typography className={flightStyles.title}>Flight Booking</Typography>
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

    <Box className={flightStyles.filterRow}>
      <Box className={flightStyles.filterContainer}>
        <Typography>Departure Airport</Typography>
        <SearchSelect value={departure} onChange={(value: string) => setDeparture(value)} className={flightStyles.filterSelect} options={[{ label: 'Cape Town', value: 'Cape Town' }, { label: 'Paris', value: 'Paris' }, { label: 'New York', value: 'New York' }]} />
      </Box>
      <Box className={flightStyles.filterContainer}>
        <Typography>Arrival Airport</Typography>
        <SearchSelect value={departure} onChange={(value: string) => setDeparture(value)} className={flightStyles.filterSelect} options={[{ label: 'Cape Town', value: 'Cape Town' }, { label: 'Paris', value: 'Paris' }, { label: 'New York', value: 'New York' }]} />
      </Box>
      <Box className={flightStyles.filterContainer}>
        <Typography>Departing</Typography>
        <DatePicker
          format='ll'
          className={flightStyles.filterDate}
        />
      </Box>
      <Box className={flightStyles.filterContainer}>
        <Typography>Returning</Typography>
        <DatePicker
          format='ll'
          className={flightStyles.filterDate}
        />
      </Box>
      <Box className={flightStyles.filterContainer}>
        <Typography>Passenger</Typography>
        <SearchSelect value={passenger} onChange={(value: string) => setPassenger(value)} className={flightStyles.filterSelect} options={[{ label: '1', value: '1' }, { label: '2', value: '2' }, { label: '3', value: '3' }]} />
      </Box>
      <Box className={flightStyles.filterContainer}>
        <Typography>Class</Typography>
        <SearchSelect value={flightClass} onChange={(value: string) => setFlightClass(value)} className={flightStyles.filterSelect} options={[{ label: 'Economy', value: 'Economy' }, { label: 'Class1', value: 'Class1' }, { label: 'Class2', value: 'Class2' }]} />
      </Box>
    </Box>
    <Box className={flightStyles.tableWrapper}>
      <TableContainer component={Paper} className={flightStyles.tableContainer}>
        <Table sx={{ minWidth: 650 }} aria-label='simple table'>
          <TableHead className={flightStyles.tableHeader}>
            <TableRow>
              <TableCell className={flightStyles.tableHeaderCell}>Flight Details</TableCell>
              <TableCell className={flightStyles.tableHeaderCell}>Economy</TableCell>
              <TableCell className={flightStyles.tableHeaderCell}>Premium Economy</TableCell>
              <TableCell className={flightStyles.tableHeaderCell}>Business</TableCell>
              <TableCell className={flightStyles.tableHeaderCell}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={flightStyles.tableCell}>
                <Box className={flightStyles.flightDetailsCell}>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>DAC</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                  <Box className={flightStyles.flightDuration}>
                    <Typography>Duration</Typography>
                    <img src='/assets/images/flight-line.png' alt='Not Found' width={240} height={20} />
                    <Typography>10 hour 25 minutes</Typography>
                  </Box>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>LON</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}><Button className={bookingStyles.bookNowButton} variant='contained' onClick={() => setShowPassengerDetailModal(true)}>Book Now</Button></TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={flightStyles.tableCell}>
                <Box className={flightStyles.flightDetailsCell}>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>DAC</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                  <Box className={flightStyles.flightDuration}>
                    <Typography>Duration</Typography>
                    <img src='/assets/images/flight-line.png' alt='Not Found' width={240} height={20} />
                    <Typography>10 hour 25 minutes</Typography>
                  </Box>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>LON</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}><Button className={bookingStyles.bookNowButton} variant='contained' onClick={() => setShowPassengerDetailModal(true)}>Book Now</Button></TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={flightStyles.tableCell}>
                <Box className={flightStyles.flightDetailsCell}>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>DAC</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                  <Box className={flightStyles.flightDuration}>
                    <Typography>Duration</Typography>
                    <img src='/assets/images/flight-line.png' alt='Not Found' width={240} height={20} />
                    <Typography>10 hour 25 minutes</Typography>
                  </Box>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>LON</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}><Button className={bookingStyles.bookNowButton} variant='contained' onClick={() => setShowPassengerDetailModal(true)}>Book Now</Button></TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={flightStyles.tableCell}>
                <Box className={flightStyles.flightDetailsCell}>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>DAC</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                  <Box className={flightStyles.flightDuration}>
                    <Typography>Duration</Typography>
                    <img src='/assets/images/flight-line.png' alt='Not Found' width={240} height={20} />
                    <Typography>10 hour 25 minutes</Typography>
                  </Box>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>LON</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}><Button className={bookingStyles.bookNowButton} variant='contained' onClick={() => setShowPassengerDetailModal(true)}>Book Now</Button></TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={flightStyles.tableCell}>
                <Box className={flightStyles.flightDetailsCell}>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>DAC</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                  <Box className={flightStyles.flightDuration}>
                    <Typography>Duration</Typography>
                    <img src='/assets/images/flight-line.png' alt='Not Found' width={240} height={20} />
                    <Typography>10 hour 25 minutes</Typography>
                  </Box>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>LON</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}><Button className={bookingStyles.bookNowButton} variant='contained' onClick={() => setShowPassengerDetailModal(true)}>Book Now</Button></TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={flightStyles.tableCell}>
                <Box className={flightStyles.flightDetailsCell}>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>DAC</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                  <Box className={flightStyles.flightDuration}>
                    <Typography>Duration</Typography>
                    <img src='/assets/images/flight-line.png' alt='Not Found' width={240} height={20} />
                    <Typography>10 hour 25 minutes</Typography>
                  </Box>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>LON</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}><Button className={bookingStyles.bookNowButton} variant='contained' onClick={() => setShowPassengerDetailModal(true)}>Book Now</Button></TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={flightStyles.tableCell}>
                <Box className={flightStyles.flightDetailsCell}>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>DAC</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                  <Box className={flightStyles.flightDuration}>
                    <Typography>Duration</Typography>
                    <img src='/assets/images/flight-line.png' alt='Not Found' width={240} height={20} />
                    <Typography>10 hour 25 minutes</Typography>
                  </Box>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>LON</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}><Button className={bookingStyles.bookNowButton} variant='contained' onClick={() => setShowPassengerDetailModal(true)}>Book Now</Button></TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={flightStyles.tableCell}>
                <Box className={flightStyles.flightDetailsCell}>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>DAC</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                  <Box className={flightStyles.flightDuration}>
                    <Typography>Duration</Typography>
                    <img src='/assets/images/flight-line.png' alt='Not Found' width={240} height={20} />
                    <Typography>10 hour 25 minutes</Typography>
                  </Box>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>LON</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}><Button className={bookingStyles.bookNowButton} variant='contained' onClick={() => setShowPassengerDetailModal(true)}>Book Now</Button></TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={flightStyles.tableCell}>
                <Box className={flightStyles.flightDetailsCell}>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>DAC</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                  <Box className={flightStyles.flightDuration}>
                    <Typography>Duration</Typography>
                    <img src='/assets/images/flight-line.png' alt='Not Found' width={240} height={20} />
                    <Typography>10 hour 25 minutes</Typography>
                  </Box>
                  <Box className={flightStyles.departureContainer}>
                    <Typography className={flightStyles.departureLocation}>LON</Typography>
                    <Typography className={flightStyles.departureTime}>18:45</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}>
                <Typography className={flightStyles.economyPrice}>$2500</Typography>
                <Typography className={flightStyles.economyDetails}>See Details</Typography>
              </TableCell>
              <TableCell className={flightStyles.tableCell}><Button className={bookingStyles.bookNowButton} variant='contained' onClick={() => setShowPassengerDetailModal(true)}>Book Now</Button></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <Box className={flightStyles.bottomContainer}>
        <Typography className={flightStyles.pages}>Show Page 1 of 4</Typography>
        <Box className={flightStyles.paginationContainer}>
          <Box className={cx(flightStyles.pageButton, styles.mr5)}><KeyboardArrowLeft sx={{ fontSize: '20px' }} /></Box>
          <Box className={cx(flightStyles.pageButton, styles.mr2, flightStyles.activePage)}><Typography className={flightStyles.pageLetter}>1</Typography></Box>
          <Box className={cx(flightStyles.pageButton, styles.mr2)}><Typography className={flightStyles.pageLetter}>2</Typography></Box>
          <Box className={cx(flightStyles.pageButton, styles.mr2)}><Typography className={flightStyles.pageLetter}>3</Typography></Box>
          <Box className={cx(flightStyles.pageButton, styles.mr2)}><Typography className={flightStyles.pageLetter}>4</Typography></Box>
          ...
          <Box className={cx(flightStyles.pageButton, styles.ml2)}><KeyboardArrowRight sx={{ fontSize: '20px' }} /></Box>
        </Box>
      </Box>
    </Box>
    <PassengerDetailModal open={showPassengerDetailModal} onClose={() => setShowPassengerDetailModal(false)} onSubmit={() => {
      setShowPassengerDetailModal(false)
      setShowPaymentAmountModal(true)
    }} />
    <PaymentAmountModal open={showPaymentAmountModal} onClose={() => setShowPaymentAmountModal(false)} onSubmit={() => {
      setShowPaymentAmountModal(false)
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

export default FlightBooking