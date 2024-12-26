import { useState } from 'react'
import { Box, InputAdornment, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material'
import cx from 'classnames'

import PlanModal from './PlanModal'
import ConfirmationModal from './ConfirmationModal'
import CompleteModal from './CompleteModal'
import SearchSelect from '@/components/Trading/TransactionHistory/SearchSelect'
import PaymentModal from '@/components/Dashboard/PaymentModal'

import subscriptionStyles from './index.module.scss'
import styles from '@/styles/common.module.scss'

const Payments = () => {
  const [bill, setBill] = useState('all')
  const [status, setStatus] = useState('all')
  const [showPlanModal, setShowPlanModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)
  const [showCompleteModal, setShowCompleteModal] = useState(false)

  return <Box className={subscriptionStyles.container}>
    <Box className={cx(styles.justifyContentBetween, styles.mb7)}>
      <Typography className={subscriptionStyles.title}>Active Subscription</Typography>
      <TextField placeholder='Search here' className={subscriptionStyles.searchBox} variant='outlined' slotProps={{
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
    <Box className={cx(subscriptionStyles.utilityContainer, styles.mb7)}>
      <Box className={subscriptionStyles.utilityItem} onClick={() => setShowPlanModal(true)}>
        <img src='/assets/images/utilities/mobile-data.png' width={68} height={68} alt='Not Found' />
        <Typography className={subscriptionStyles.utilityTitle}>Data Subscriptions</Typography>
      </Box>
      <Box className={subscriptionStyles.utilityItem} onClick={() => setShowPlanModal(true)}>
        <img src='/assets/images/utilities/smart-tv.png' width={68} height={68} alt='Not Found' />
        <Typography className={subscriptionStyles.utilityTitle}>TV Subscriptions</Typography>
      </Box>
      <Box className={subscriptionStyles.utilityItem} onClick={() => setShowPlanModal(true)}>
        <img src='/assets/images/utilities/router.png' width={68} height={68} alt='Not Found' />
        <Typography className={subscriptionStyles.utilityTitle}>Broadband</Typography>
      </Box>
      <Box className={cx(subscriptionStyles.utilityItem, subscriptionStyles.hidden)} >
      </Box>
      <Box className={cx(subscriptionStyles.utilityItem, subscriptionStyles.hidden)} >
      </Box>
      <Box className={cx(subscriptionStyles.utilityItem, subscriptionStyles.hidden)} >
      </Box>
    </Box>
    <Box className={cx(styles.justifyContentBetween, styles.mb7)}>
      <Typography className={subscriptionStyles.title}>All Subscriptions</Typography>
      <TextField placeholder='Search here' className={subscriptionStyles.searchBox} variant='outlined' slotProps={{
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
    <Box className={cx(subscriptionStyles.utilityContainer, styles.mb10)}>
      <Box className={subscriptionStyles.utilityItem} onClick={() => setShowPlanModal(true)}>
        <img src='/assets/images/utilities/dumbbell.png' width={68} height={68} alt='Not Found' />
        <Typography className={subscriptionStyles.utilityTitle}>Health & Wellness</Typography>
      </Box>
      <Box className={subscriptionStyles.utilityItem} onClick={() => setShowPlanModal(true)}>
        <img src='/assets/images/utilities/outlet.png' width={68} height={68} alt='Not Found' />
        <Typography className={subscriptionStyles.utilityTitle}>Electricity</Typography>
      </Box>
      <Box className={subscriptionStyles.utilityItem} onClick={() => setShowPlanModal(true)}>
        <img src='/assets/images/utilities/mortarboard.png' width={68} height={68} alt='Not Found' />
        <Typography className={subscriptionStyles.utilityTitle}>Education</Typography>
      </Box>
      <Box className={subscriptionStyles.utilityItem} onClick={() => setShowPlanModal(true)}>
        <img src='/assets/images/utilities/vpn.png' width={68} height={68} alt='Not Found' />
        <Typography className={subscriptionStyles.utilityTitle}>VPN</Typography>
      </Box>
      <Box className={cx(subscriptionStyles.utilityItem, subscriptionStyles.hidden)} >
      </Box>
      <Box className={cx(subscriptionStyles.utilityItem, subscriptionStyles.hidden)} >
      </Box>
    </Box>

    <Box className={cx(subscriptionStyles.historyLabelContainer, styles.mb6)}>
      <Typography className={subscriptionStyles.transactionHistoryLabel}>Subscriptions History</Typography>
      <Box className={subscriptionStyles.filterContainer}>
        <Typography className={subscriptionStyles.filterLabel}>Subscription</Typography>
        <SearchSelect value={bill} onChange={(value: string) => setBill(value)} className={cx(subscriptionStyles.filterSelect, styles.mr7)} options={[{ label: 'All', value: 'all' }, { label: 'Bill 1', value: 'bill1' }, { label: 'Bill 2', value: 'bill2' }]} />
        <Typography className={subscriptionStyles.filterLabel} >Status</Typography>
        <SearchSelect value={status} onChange={(value: string) => setStatus(value)} className={cx(subscriptionStyles.filterSelect)} options={[{ label: 'All', value: 'all' }, { label: 'Status 1', value: 'status1' }, { label: 'Status 2', value: 'status2' }]} />
      </Box>
    </Box>
    <Box className={subscriptionStyles.tableWrapper}>
      <TableContainer component={Paper} className={subscriptionStyles.tableContainer}>
        <Table sx={{ minWidth: 650 }} aria-label='simple table'>
          <TableHead className={subscriptionStyles.tableHeader}>
            <TableRow>
              <TableCell className={subscriptionStyles.tableHeaderCell}>Date</TableCell>
              <TableCell className={subscriptionStyles.tableHeaderCell}>Subscription Name</TableCell>
              <TableCell className={subscriptionStyles.tableHeaderCell}>Subscription Type</TableCell>
              <TableCell className={subscriptionStyles.tableHeaderCell}>Subscription Period</TableCell>
              <TableCell className={subscriptionStyles.tableHeaderCell}>Payment Method</TableCell>
              <TableCell className={subscriptionStyles.tableHeaderCell}>Payment Amount</TableCell>
              <TableCell className={cx(subscriptionStyles.tableHeaderCell, styles.borderRightNone)}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={subscriptionStyles.tableCell}>
                <Box className={subscriptionStyles.tableDateCell}>
                  <Typography className={subscriptionStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={subscriptionStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Netflix</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Streaming</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Jan 1, 2024 - Jan 31, 2024</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell)}>
                <Box className={subscriptionStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell, subscriptionStyles.txActive)}>Active</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={subscriptionStyles.tableCell}>
                <Box className={subscriptionStyles.tableDateCell}>
                  <Typography className={subscriptionStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={subscriptionStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Netflix</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Streaming</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Jan 1, 2024 - Jan 31, 2024</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell)}>
                <Box className={subscriptionStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell, subscriptionStyles.txActive)}>Active</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={subscriptionStyles.tableCell}>
                <Box className={subscriptionStyles.tableDateCell}>
                  <Typography className={subscriptionStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={subscriptionStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Netflix</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Streaming</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Jan 1, 2024 - Jan 31, 2024</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell)}>
                <Box className={subscriptionStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell, subscriptionStyles.txActive)}>Active</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={subscriptionStyles.tableCell}>
                <Box className={subscriptionStyles.tableDateCell}>
                  <Typography className={subscriptionStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={subscriptionStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Netflix</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Streaming</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Jan 1, 2024 - Jan 31, 2024</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell)}>
                <Box className={subscriptionStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell, subscriptionStyles.txActive)}>Active</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={subscriptionStyles.tableCell}>
                <Box className={subscriptionStyles.tableDateCell}>
                  <Typography className={subscriptionStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={subscriptionStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Netflix</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Streaming</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Jan 1, 2024 - Jan 31, 2024</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell)}>
                <Box className={subscriptionStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell, subscriptionStyles.txActive)}>Active</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={subscriptionStyles.tableCell}>
                <Box className={subscriptionStyles.tableDateCell}>
                  <Typography className={subscriptionStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={subscriptionStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Netflix</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Streaming</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Jan 1, 2024 - Jan 31, 2024</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell)}>
                <Box className={subscriptionStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell, subscriptionStyles.txActive)}>Active</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={subscriptionStyles.tableCell}>
                <Box className={subscriptionStyles.tableDateCell}>
                  <Typography className={subscriptionStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={subscriptionStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Netflix</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Streaming</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Jan 1, 2024 - Jan 31, 2024</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell)}>
                <Box className={subscriptionStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell, subscriptionStyles.txActive)}>Active</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={subscriptionStyles.tableCell}>
                <Box className={subscriptionStyles.tableDateCell}>
                  <Typography className={subscriptionStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={subscriptionStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Netflix</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Streaming</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Jan 1, 2024 - Jan 31, 2024</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell)}>
                <Box className={subscriptionStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell, subscriptionStyles.txActive)}>Active</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={subscriptionStyles.tableCell}>
                <Box className={subscriptionStyles.tableDateCell}>
                  <Typography className={subscriptionStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={subscriptionStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Netflix</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Streaming</TableCell>
              <TableCell className={subscriptionStyles.tableCell}>Jan 1, 2024 - Jan 31, 2024</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell)}>
                <Box className={subscriptionStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={subscriptionStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(subscriptionStyles.tableCell, subscriptionStyles.txActive)}>Active</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <Box className={subscriptionStyles.bottomContainer}>
        <Typography className={subscriptionStyles.pages}>Show Page 1 of 4</Typography>
        <Box className={subscriptionStyles.paginationContainer}>
          <Box className={cx(subscriptionStyles.pageButton, styles.mr5)}><KeyboardArrowLeft sx={{ fontSize: '20px' }} /></Box>
          <Box className={cx(subscriptionStyles.pageButton, styles.mr2, subscriptionStyles.activePage)}><Typography className={subscriptionStyles.pageLetter}>1</Typography></Box>
          <Box className={cx(subscriptionStyles.pageButton, styles.mr2)}><Typography className={subscriptionStyles.pageLetter}>2</Typography></Box>
          <Box className={cx(subscriptionStyles.pageButton, styles.mr2)}><Typography className={subscriptionStyles.pageLetter}>3</Typography></Box>
          <Box className={cx(subscriptionStyles.pageButton, styles.mr2)}><Typography className={subscriptionStyles.pageLetter}>4</Typography></Box>
          ...
          <Box className={cx(subscriptionStyles.pageButton, styles.ml2)}><KeyboardArrowRight sx={{ fontSize: '20px' }} /></Box>
        </Box>
      </Box>
    </Box>
    <PlanModal open={showPlanModal} onClose={() => setShowPlanModal(false)} onSubmit={() => {
      setShowPlanModal(false)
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

export default Payments