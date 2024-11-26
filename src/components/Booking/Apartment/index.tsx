import { useState } from "react"
import { Link } from "react-router-dom"
import cx from 'classnames'
import { Box, InputAdornment, TextField, Typography } from "@mui/material"
import { ArrowBack, KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material"
import { DatePicker } from "@mui/x-date-pickers-pro"

import SearchSelect from "../../Trading/TransactionHistory/SearchSelect"
import ApartmentItem from './ApartmentItem'

import apartmentStyles from './index.module.scss'
import bookingStyles from '../index.module.scss'
import styles from '../../../styles/common.module.scss'

const Apartments = () => {
  const [location, setLocation] = useState('Cape Town')
  const [type, setType] = useState('type1')
  const [priceRange, setPriceRange] = useState('range1')
  const [apartmentClass, setApartmentClass] = useState('Economy')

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
            <InputAdornment position="start">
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
    <Box className={apartmentStyles.filterRow}>
      <Box className={apartmentStyles.filterContainer}>
        <Typography>Location</Typography>
        <SearchSelect value={location} onChange={(value: string) => setLocation(value)} className={apartmentStyles.filterSelect} options={[{ label: 'Cape Town', value: 'Cape Town' }, { label: 'Paris', value: 'Paris' }, { label: 'New York', value: 'New York' }]} />
      </Box>
      <Box className={apartmentStyles.filterContainer}>
        <Typography>Arrival Airport</Typography>
        <SearchSelect value={type} onChange={(value: string) => setType(value)} className={apartmentStyles.filterSelect} options={[{ label: 'Type 1', value: 'type1' }, { label: 'Type 2', value: 'type2' }, { label: 'Type 3', value: 'type3' }]} />
      </Box>
      <Box className={apartmentStyles.filterContainer}>
        <Typography>Check In</Typography>
        <DatePicker
          format="ll"
          className={apartmentStyles.filterDate}
        />
      </Box>
      <Box className={apartmentStyles.filterContainer}>
        <Typography>Check Out</Typography>
        <DatePicker
          format="ll"
          className={apartmentStyles.filterDate}
        />
      </Box>
      <Box className={apartmentStyles.filterContainer}>
        <Typography>Price Range</Typography>
        <SearchSelect value={priceRange} onChange={(value: string) => setPriceRange(value)} className={apartmentStyles.filterSelect} options={[{ label: '$200-$3000', value: 'range1' }, { label: '$3000-$10000', value: 'range2' }, { label: '$10000-', value: 'range3' }]} />
      </Box>
      <Box className={apartmentStyles.filterContainer}>
        <Typography>Class</Typography>
        <SearchSelect value={apartmentClass} onChange={(value: string) => setApartmentClass(value)} className={apartmentStyles.filterSelect} options={[{ label: 'Economy', value: 'Economy' }, { label: 'Class1', value: 'Class1' }, { label: 'Class2', value: 'Class2' }]} />
      </Box>
    </Box>
    <Box className={apartmentStyles.listContainer}>
      <Box className={apartmentStyles.listRow}>
        <ApartmentItem />
        <ApartmentItem />
        <ApartmentItem />
        <ApartmentItem />
      </Box>
      <Box className={apartmentStyles.listRow}>
        <ApartmentItem />
        <ApartmentItem />
        <ApartmentItem />
        <ApartmentItem />
      </Box>
      <Box className={apartmentStyles.listRow}>
        <ApartmentItem />
        <ApartmentItem />
        <ApartmentItem />
        <ApartmentItem />
      </Box>
    </Box>
    <Box className={apartmentStyles.bottomContainer}>
      <Typography className={apartmentStyles.pages}>Show Page 1 of 4</Typography>
      <Box className={apartmentStyles.paginationContainer}>
        <Box className={cx(apartmentStyles.pageButton, styles.mr5)}><KeyboardArrowLeft sx={{ fontSize: '20px' }} /></Box>
        <Box className={cx(apartmentStyles.pageButton, styles.mr2, apartmentStyles.activePage)}><Typography className={apartmentStyles.pageLetter}>1</Typography></Box>
        <Box className={cx(apartmentStyles.pageButton, styles.mr2)}><Typography className={apartmentStyles.pageLetter}>2</Typography></Box>
        <Box className={cx(apartmentStyles.pageButton, styles.mr2)}><Typography className={apartmentStyles.pageLetter}>3</Typography></Box>
        <Box className={cx(apartmentStyles.pageButton, styles.mr2)}><Typography className={apartmentStyles.pageLetter}>4</Typography></Box>
        ...
        <Box className={cx(apartmentStyles.pageButton, styles.ml2)}><KeyboardArrowRight sx={{ fontSize: '20px' }} /></Box>
      </Box>
    </Box>
  </Box>
}

export default Apartments