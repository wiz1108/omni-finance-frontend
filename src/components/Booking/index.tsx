import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Box, Button, InputAdornment, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material'
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker'
import { SingleInputDateRangeField } from '@mui/x-date-pickers-pro/SingleInputDateRangeField'
import cx from 'classnames'

import Tabs from '@/components/common/Tabs'
import SearchSelect from '@/components/Trading/TransactionHistory/SearchSelect'

import bookingStyles from './index.module.scss'
import styles from '@/styles/common.module.scss'

const Booking = () => {
  const [tab, setTab] = useState('Flight')
  const [location, setLocation] = useState('Cape Town')
  const [priceRange, setPriceRange] = useState('$0 - $100')

  return <Box className={bookingStyles.container}>
    <Box className={cx(styles.justifyContentBetween, styles.mb6)}>
      <Typography className={bookingStyles.title}>Explore and book flights or apartments for your next journey</Typography>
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
    <Box className={bookingStyles.bookingTypes}>
      <Box className={bookingStyles.totalBooking}>
        <Typography className={bookingStyles.totalBookingLabel}>Total Booking</Typography>
        <Box className={cx(styles.containerBetween, styles.alignItemsCenter)}>
          <Typography className={bookingStyles.totalBookingCount}>230</Typography>
          <Box className={styles.container}>
            <img src='/assets/images/bookings/flight.png' alt='Not Found' width={56} height={56} />
            <img src='/assets/images/bookings/apartment.png' width={56} height={56} alt='Not Found' className={styles.mlm5} />
          </Box>
        </Box>
      </Box>
      <Box className={bookingStyles.bookingFlights}>
        <Box className={styles.containerVerticalBetween}>
          <Typography className={bookingStyles.bookingFlightsLabel}>Flights</Typography>
          <Typography className={bookingStyles.bookingFlightsDesc}>Book domestic and international flights with ease</Typography>
          <Link to='/booking/flights'><Button variant='contained' className={bookingStyles.bookNowButton}>Book Now</Button></Link>
        </Box>
        <img src='/assets/images/bookings/flight.png' alt='Not Found' width={56} height={56} />
      </Box>
      <Box className={bookingStyles.bookingFlights}>
        <Box className={styles.containerVerticalBetween}>
          <Box className={styles.containerVertical}>
            <Typography className={bookingStyles.bookingFlightsLabel}>Apartments</Typography>
            <Typography className={bookingStyles.bookingFlightsDesc}>Find the perfect place to stay</Typography>
          </Box>
          <Link to='/booking/apartment'><Button variant='contained' className={bookingStyles.bookNowButton}>Book Now</Button></Link>
        </Box>
        <img src='/assets/images/bookings/apartment.png' width={56} height={56} alt='Not Found' />
      </Box>
    </Box>
    <Box className={bookingStyles.bookingHistoryContainer}>
      <Box className={bookingStyles.historyLabelContainer}>
        <Typography className={bookingStyles.historyLabel}>Booking History</Typography>
        <Tabs labels={['Flight', 'Apartment']} value={tab} onChange={(e: any) => setTab(e.target.value)} />
      </Box>
      <Box className={bookingStyles.selectContainer}>
        <Box className={bookingStyles.selectGroup}>
          <Typography className={bookingStyles.selectLabel}>Location</Typography>
          <SearchSelect value={location} onChange={(value: string) => setLocation(value)} className={bookingStyles.filterSelect} options={[{ label: 'Cape Town', value: 'Cape Town' }, { label: 'Paris', value: 'Paris' }, { label: 'New York', value: 'New York' }]} />
        </Box>
        <Box className={bookingStyles.selectGroup}>
          <Typography className={bookingStyles.selectLabel}>Time Period</Typography>
          <DateRangePicker
            slots={{ field: SingleInputDateRangeField }}
            name='allowedRange'
            className={bookingStyles.datePicker}
            format='ll'
          />
        </Box>
        <Box className={bookingStyles.selectGroup}>
          <Typography className={bookingStyles.selectLabel}>Price Range</Typography>
          <SearchSelect value={priceRange} onChange={(value: string) => setPriceRange(value)} className={bookingStyles.filterSelect} options={[{ label: '$0 - $100', value: '$0 - $100' }, { label: '$100 - $200', value: '$100 - $200' }, { label: '$200 - $300', value: '$200 - $300' }]} />
        </Box>
      </Box>
      <TableContainer component={Paper} className={bookingStyles.tableContainer}>
        <Table sx={{ minWidth: 650 }} aria-label='simple table'>
          <TableHead className={bookingStyles.tableHeader}>
            <TableRow>
              <TableCell className={bookingStyles.tableHeaderCell}>Apartment Name</TableCell>
              <TableCell className={bookingStyles.tableHeaderCell}>Location</TableCell>
              <TableCell className={bookingStyles.tableHeaderCell}>Area</TableCell>
              <TableCell className={bookingStyles.tableHeaderCell}>Check In</TableCell>
              <TableCell className={bookingStyles.tableHeaderCell}>Check Out</TableCell>
              <TableCell className={cx(bookingStyles.tableHeaderCell, styles.borderRightNone)}>Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bookingStyles.apartmentNameCell}>
                <Box className={bookingStyles.apartmentName}><img src='/assets/images/apartment.jpg' className={styles.borderRadius2} width={82} height={64} alt='Not Found' /> Pan Pacific Apartment
                </Box></TableCell>
              <TableCell className={bookingStyles.tableCell}>London</TableCell>
              <TableCell className={bookingStyles.tableCell}>1200 sqft</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/12/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/15/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>$2500</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bookingStyles.apartmentNameCell}>
                <Box className={bookingStyles.apartmentName}><img src='/assets/images/apartment.jpg' className={styles.borderRadius2} width={82} height={64} alt='Not Found' /> Pan Pacific Apartment
                </Box></TableCell>
              <TableCell className={bookingStyles.tableCell}>London</TableCell>
              <TableCell className={bookingStyles.tableCell}>1200 sqft</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/12/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/15/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>$2500</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bookingStyles.apartmentNameCell}>
                <Box className={bookingStyles.apartmentName}><img src='/assets/images/apartment.jpg' className={styles.borderRadius2} width={82} height={64} alt='Not Found' /> Pan Pacific Apartment
                </Box></TableCell>
              <TableCell className={bookingStyles.tableCell}>London</TableCell>
              <TableCell className={bookingStyles.tableCell}>1200 sqft</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/12/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/15/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>$2500</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bookingStyles.apartmentNameCell}>
                <Box className={bookingStyles.apartmentName}><img src='/assets/images/apartment.jpg' className={styles.borderRadius2} width={82} height={64} alt='Not Found' /> Pan Pacific Apartment
                </Box></TableCell>
              <TableCell className={bookingStyles.tableCell}>London</TableCell>
              <TableCell className={bookingStyles.tableCell}>1200 sqft</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/12/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/15/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>$2500</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bookingStyles.apartmentNameCell}>
                <Box className={bookingStyles.apartmentName}><img src='/assets/images/apartment.jpg' className={styles.borderRadius2} width={82} height={64} alt='Not Found' /> Pan Pacific Apartment
                </Box></TableCell>
              <TableCell className={bookingStyles.tableCell}>London</TableCell>
              <TableCell className={bookingStyles.tableCell}>1200 sqft</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/12/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/15/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>$2500</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bookingStyles.apartmentNameCell}>
                <Box className={bookingStyles.apartmentName}><img src='/assets/images/apartment.jpg' className={styles.borderRadius2} width={82} height={64} alt='Not Found' /> Pan Pacific Apartment
                </Box></TableCell>
              <TableCell className={bookingStyles.tableCell}>London</TableCell>
              <TableCell className={bookingStyles.tableCell}>1200 sqft</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/12/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/15/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>$2500</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bookingStyles.apartmentNameCell}>
                <Box className={bookingStyles.apartmentName}><img src='/assets/images/apartment.jpg' className={styles.borderRadius2} width={82} height={64} alt='Not Found' /> Pan Pacific Apartment
                </Box></TableCell>
              <TableCell className={bookingStyles.tableCell}>London</TableCell>
              <TableCell className={bookingStyles.tableCell}>1200 sqft</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/12/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/15/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>$2500</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bookingStyles.apartmentNameCell}>
                <Box className={bookingStyles.apartmentName}><img src='/assets/images/apartment.jpg' className={styles.borderRadius2} width={82} height={64} alt='Not Found' /> Pan Pacific Apartment
                </Box></TableCell>
              <TableCell className={bookingStyles.tableCell}>London</TableCell>
              <TableCell className={bookingStyles.tableCell}>1200 sqft</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/12/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>10/15/2024</TableCell>
              <TableCell className={bookingStyles.tableCell}>$2500</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <Box className={bookingStyles.bottomContainer}>
        <Typography className={bookingStyles.pages}>Show Page 1 of 4</Typography>
        <Box className={bookingStyles.paginationContainer}>
          <Box className={cx(bookingStyles.pageButton, styles.mr5)}><KeyboardArrowLeft sx={{ fontSize: '20px' }} /></Box>
          <Box className={cx(bookingStyles.pageButton, styles.mr2, bookingStyles.activePage)}><Typography className={bookingStyles.pageLetter}>1</Typography></Box>
          <Box className={cx(bookingStyles.pageButton, styles.mr2)}><Typography className={bookingStyles.pageLetter}>2</Typography></Box>
          <Box className={cx(bookingStyles.pageButton, styles.mr2)}><Typography className={bookingStyles.pageLetter}>3</Typography></Box>
          <Box className={cx(bookingStyles.pageButton, styles.mr2)}><Typography className={bookingStyles.pageLetter}>4</Typography></Box>
          ...
          <Box className={cx(bookingStyles.pageButton, styles.ml2)}><KeyboardArrowRight sx={{ fontSize: '20px' }} /></Box>
        </Box>
      </Box>
    </Box>
  </Box>
}

export default Booking