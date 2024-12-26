import { useState } from 'react'
import { Box, InputAdornment, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material'
import cx from 'classnames'

import SelectProviderModal from './SelectProviderModal'
import PaymentAmountModal from './PaymentAmountModal'
import AccountDetailModal from './AccountDetailModal'
import PaymentModal from './PaymentModal'
import ConfirmationModal from './ConfirmationModal'
import CompleteModal from './CompleteModal'
import SearchSelect from '@/components/Trading/TransactionHistory/SearchSelect'

import paymentStyles from './index.module.scss'
import styles from '@/styles/common.module.scss'

const Payments = () => {
  const [bill, setBill] = useState('all')
  const [status, setStatus] = useState('all')
  const [showProviderModal, setShowProviderModal] = useState(false)
  const [showAccountDetailModal, setShowAccountDetailModal] = useState(false)
  const [showPaymentAmountModal, setShowPaymentAmountModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)
  const [showCompleteModal, setShowCompleteModal] = useState(false)

  return <Box className={paymentStyles.container}>
    <Box className={cx(styles.justifyContentBetween, styles.mb7)}>
      <Typography className={paymentStyles.title}>All Organizations</Typography>
      <TextField placeholder='Search here' className={paymentStyles.searchBox} variant='outlined' slotProps={{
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
    <Box className={cx(paymentStyles.utilityContainer, styles.mb7)}>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/electricity.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>Electricity</Typography>
      </Box>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/gas.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>Gas</Typography>
      </Box>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/water.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>Water</Typography>
      </Box>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/internet.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>Internet</Typography>
      </Box>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/telephone.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>Telephone</Typography>
      </Box>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/tv.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>TV</Typography>
      </Box>
    </Box>
    <Box className={cx(paymentStyles.utilityContainer, styles.mb10)}>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/credit-card.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>Credit Card</Typography>
      </Box>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/receipt.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>Govt. Fees</Typography>
      </Box>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/insurance.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>Insurance</Typography>
      </Box>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/location.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>Tracker</Typography>
      </Box>
      <Box className={paymentStyles.utilityItem} onClick={() => setShowProviderModal(true)}>
        <img src='/assets/images/utilities/cards.png' width={68} height={68} alt='Not Found' />
        <Typography className={paymentStyles.utilityTitle}>Others</Typography>
      </Box>
      <Box className={cx(paymentStyles.utilityItem, paymentStyles.hidden)} >
      </Box>
    </Box>

    <Box className={cx(paymentStyles.historyLabelContainer, styles.mb6)}>
      <Typography className={paymentStyles.transactionHistoryLabel}>Bill Payment History</Typography>
      <Box className={paymentStyles.filterContainer}>
        <Typography className={paymentStyles.filterLabel}>Type</Typography>
        <SearchSelect value={bill} onChange={(value: string) => setBill(value)} className={cx(paymentStyles.filterSelect, styles.mr7)} options={[{ label: 'All', value: 'all' }, { label: 'Bill 1', value: 'bill1' }, { label: 'Bill 2', value: 'bill2' }]} />
        <Typography className={paymentStyles.filterLabel} >Status</Typography>
        <SearchSelect value={status} onChange={(value: string) => setStatus(value)} className={cx(paymentStyles.filterSelect)} options={[{ label: 'All', value: 'all' }, { label: 'Status 1', value: 'status1' }, { label: 'Status 2', value: 'status2' }]} />
      </Box>
    </Box>
    <Box className={paymentStyles.tableWrapper}>
      <TableContainer component={Paper} className={paymentStyles.tableContainer}>
        <Table sx={{ minWidth: 650 }} aria-label='simple table'>
          <TableHead className={paymentStyles.tableHeader}>
            <TableRow>
              <TableCell className={paymentStyles.tableHeaderCell}>Date</TableCell>
              <TableCell className={paymentStyles.tableHeaderCell}>Bill for</TableCell>
              <TableCell className={paymentStyles.tableHeaderCell}>Account number</TableCell>
              <TableCell className={paymentStyles.tableHeaderCell}>Amount</TableCell>
              <TableCell className={paymentStyles.tableHeaderCell}>Payment method</TableCell>
              <TableCell className={cx(paymentStyles.tableHeaderCell, styles.borderRightNone)}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={paymentStyles.tableCell}>
                <Box className={paymentStyles.tableDateCell}>
                  <Typography className={paymentStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={paymentStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={paymentStyles.tableCell}>Electricity</TableCell>
              <TableCell className={paymentStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={paymentStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(paymentStyles.tableCell)}>
                <Box className={paymentStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={cx(paymentStyles.tableCell, paymentStyles.txPending)}>Pending</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={paymentStyles.tableCell}>
                <Box className={paymentStyles.tableDateCell}>
                  <Typography className={paymentStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={paymentStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={paymentStyles.tableCell}>Gas</TableCell>
              <TableCell className={paymentStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={paymentStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(paymentStyles.tableCell)}>
                <Box className={paymentStyles.paymentMethod}>
                  <img src='/assets/images/payments/visa.png' alt='Not Found' width={40} height={28} />
                  Visa
                </Box>
              </TableCell>
              <TableCell className={cx(paymentStyles.tableCell, paymentStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={paymentStyles.tableCell}>
                <Box className={paymentStyles.tableDateCell}>
                  <Typography className={paymentStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={paymentStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={paymentStyles.tableCell}>Water</TableCell>
              <TableCell className={paymentStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={paymentStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(paymentStyles.tableCell)}>
                <Box className={paymentStyles.paymentMethod}>
                  <img src='/assets/images/payments/paypal.png' alt='Not Found' width={40} height={28} />
                  Paypal
                </Box>
              </TableCell>
              <TableCell className={cx(paymentStyles.tableCell, paymentStyles.txFailed)}>Failed</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={paymentStyles.tableCell}>
                <Box className={paymentStyles.tableDateCell}>
                  <Typography className={paymentStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={paymentStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={paymentStyles.tableCell}>Internet</TableCell>
              <TableCell className={paymentStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={paymentStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(paymentStyles.tableCell)}>
                <Box className={paymentStyles.paymentMethod}>
                  <img src='/assets/images/payments/apple-pay.png' alt='Not Found' width={40} height={28} />
                  Apple Pay
                </Box>
              </TableCell>
              <TableCell className={cx(paymentStyles.tableCell, paymentStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={paymentStyles.tableCell}>
                <Box className={paymentStyles.tableDateCell}>
                  <Typography className={paymentStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={paymentStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={paymentStyles.tableCell}>Telephone</TableCell>
              <TableCell className={paymentStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={paymentStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(paymentStyles.tableCell)}>
                <Box className={paymentStyles.paymentMethod}>
                  <img src='/assets/images/payments/google-pay.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={cx(paymentStyles.tableCell, paymentStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={paymentStyles.tableCell}>
                <Box className={paymentStyles.tableDateCell}>
                  <Typography className={paymentStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={paymentStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={paymentStyles.tableCell}>TV</TableCell>
              <TableCell className={paymentStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={paymentStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(paymentStyles.tableCell)}>
                <Box className={paymentStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={cx(paymentStyles.tableCell, paymentStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={paymentStyles.tableCell}>
                <Box className={paymentStyles.tableDateCell}>
                  <Typography className={paymentStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={paymentStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={paymentStyles.tableCell}>Credit Card</TableCell>
              <TableCell className={paymentStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={paymentStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(paymentStyles.tableCell)}>
                <Box className={paymentStyles.paymentMethod}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={cx(paymentStyles.tableCell, paymentStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={paymentStyles.tableCell}>
                <Box className={paymentStyles.tableDateCell}>
                  <Typography className={paymentStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={paymentStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={paymentStyles.tableCell}>Insurance</TableCell>
              <TableCell className={paymentStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={paymentStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(paymentStyles.tableCell)}>
                <Box className={paymentStyles.paymentMethod}>
                  <img src='/assets/images/payments/visa.png' alt='Not Found' width={40} height={28} />
                  Visa
                </Box>
              </TableCell>
              <TableCell className={cx(paymentStyles.tableCell, paymentStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={paymentStyles.tableCell}>
                <Box className={paymentStyles.tableDateCell}>
                  <Typography className={paymentStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={paymentStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={paymentStyles.tableCell}>Tracker</TableCell>
              <TableCell className={paymentStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={paymentStyles.tableCell}>$10.00</TableCell>
              <TableCell className={cx(paymentStyles.tableCell)}>
                <Box className={paymentStyles.paymentMethod}>
                  <img src='/assets/images/payments/visa.png' alt='Not Found' width={40} height={28} />
                  Visa
                </Box>
              </TableCell>
              <TableCell className={cx(paymentStyles.tableCell, paymentStyles.txFailed)}>Failed</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <Box className={paymentStyles.bottomContainer}>
        <Typography className={paymentStyles.pages}>Show Page 1 of 4</Typography>
        <Box className={paymentStyles.paginationContainer}>
          <Box className={cx(paymentStyles.pageButton, styles.mr5)}><KeyboardArrowLeft sx={{ fontSize: '20px' }} /></Box>
          <Box className={cx(paymentStyles.pageButton, styles.mr2, paymentStyles.activePage)}><Typography className={paymentStyles.pageLetter}>1</Typography></Box>
          <Box className={cx(paymentStyles.pageButton, styles.mr2)}><Typography className={paymentStyles.pageLetter}>2</Typography></Box>
          <Box className={cx(paymentStyles.pageButton, styles.mr2)}><Typography className={paymentStyles.pageLetter}>3</Typography></Box>
          <Box className={cx(paymentStyles.pageButton, styles.mr2)}><Typography className={paymentStyles.pageLetter}>4</Typography></Box>
          ...
          <Box className={cx(paymentStyles.pageButton, styles.ml2)}><KeyboardArrowRight sx={{ fontSize: '20px' }} /></Box>
        </Box>
      </Box>
    </Box>
    <SelectProviderModal open={showProviderModal} onClose={() => setShowProviderModal(false)} onSubmit={() => {
      setShowProviderModal(false)
      setShowAccountDetailModal(true)
    }} />
    <AccountDetailModal open={showAccountDetailModal} onClose={() => setShowAccountDetailModal(false)} onSubmit={() => {
      setShowAccountDetailModal(false)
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

export default Payments