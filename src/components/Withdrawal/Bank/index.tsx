import { useState } from 'react'
import { Badge, Box, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import { Add, KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material'
import cx from 'classnames'

import AddCardModal from './AddCardModal'
import SearchSelect from '@/components/Trading/TransactionHistory/SearchSelect'

import bankStyles from './index.module.scss'
import styles from '@/styles/common.module.scss'

const Bank = () => {
  const [type, setType] = useState('type1')
  const [asset, setAsset] = useState('all')
  const [status, setStatus] = useState('all')
  const [showAddCardModal, setShowAddCardModal] = useState(false)

  return <Box className={bankStyles.container}>
    <Typography className={bankStyles.title}>Accounts</Typography>
    <Box className={bankStyles.paymentContainer}>
      <TableContainer>
        <Table size='small' aria-label='a dense table'>
          <TableHead>
            <TableRow className={bankStyles.accountTableHeaderRow}>
              <TableCell className={cx(bankStyles.accountTableHeader, styles.pl5)}>Card</TableCell>
              <TableCell className={cx(bankStyles.accountTableHeader)}>Type</TableCell>
              <TableCell className={cx(bankStyles.accountTableHeader)}>Status</TableCell>
              <TableCell className={cx(bankStyles.accountTableHeader)}>Exp. date</TableCell>
              <TableCell className={cx(bankStyles.accountTableHeader)}>Currency</TableCell>
              <TableCell className={cx(bankStyles.accountTableHeader)}>Balance</TableCell>
              <TableCell className={cx(bankStyles.accountTableHeader)}>State</TableCell>
            </TableRow>
          </TableHead>
          <TableBody className={bankStyles.accountTableBody}>
            <TableRow
              // sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              className={cx(bankStyles.accountTableRow, styles.mb4)}
            >
              <TableCell className={cx(bankStyles.accountTableCell, styles.pl5)}>
                <Box className={bankStyles.cardContainer}>
                  <img src='/assets/images/payments/mastercard.png' width={52} height={36} alt='Not Found' />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={bankStyles.accountTableCell}>Debit</TableCell>
              <TableCell className={bankStyles.accountTableCell}>Active</TableCell>
              <TableCell className={bankStyles.accountTableCell}>06/2024</TableCell>
              <TableCell className={bankStyles.accountTableCell}>USD</TableCell>
              <TableCell className={bankStyles.accountTableCell}>1,598,000</TableCell>
              <TableCell className={bankStyles.accountTableCell}><Badge className={bankStyles.defaultPayment}>Default</Badge></TableCell>
            </TableRow>
            <TableRow className={bankStyles.paddingRow} />
            <TableRow
              // sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              className={cx(bankStyles.accountTableRow, styles.mb4)}
            >
              <TableCell className={cx(bankStyles.accountTableCell, styles.pl5)}>
                <Box className={bankStyles.cardContainer}>
                  <img src='/assets/images/payments/visa.png' width={52} height={36} alt='Not Found' />
                  Visa
                </Box>
              </TableCell>
              <TableCell className={bankStyles.accountTableCell}>Debit</TableCell>
              <TableCell className={bankStyles.accountTableCell}>Active</TableCell>
              <TableCell className={bankStyles.accountTableCell}>06/2024</TableCell>
              <TableCell className={bankStyles.accountTableCell}>USD</TableCell>
              <TableCell className={bankStyles.accountTableCell}>1,598,000</TableCell>
              <TableCell className={bankStyles.accountTableCell}><Badge className={bankStyles.defaultPayment}>Default</Badge></TableCell>
            </TableRow>
            <TableRow className={bankStyles.paddingRow} />
            <TableRow
              // sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              className={cx(bankStyles.accountTableRow, styles.mb4)}
            >
              <TableCell className={cx(bankStyles.accountTableCell, styles.pl5)}>
                <Box className={bankStyles.cardContainer}>
                  <img src='/assets/images/payments/paypal.png' width={52} height={36} alt='Not Found' />
                  Paypal
                </Box>
              </TableCell>
              <TableCell className={bankStyles.accountTableCell}>Debit</TableCell>
              <TableCell className={bankStyles.accountTableCell}>Active</TableCell>
              <TableCell className={bankStyles.accountTableCell}>06/2024</TableCell>
              <TableCell className={bankStyles.accountTableCell}>USD</TableCell>
              <TableCell className={bankStyles.accountTableCell}>1,598,000</TableCell>
              <TableCell className={bankStyles.accountTableCell}><Badge className={bankStyles.defaultPayment}>Default</Badge></TableCell>
            </TableRow>
            <TableRow className={bankStyles.paddingRow} />
            <TableRow
              // sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              className={cx(bankStyles.accountTableRow, styles.mb4)}
            >
              <TableCell className={cx(bankStyles.accountTableCell, styles.pl5)}>
                <Box className={bankStyles.cardContainer}>
                  <img src='/assets/images/payments/apple-pay.png' width={52} height={36} alt='Not Found' />
                  Apple Pay
                </Box>
              </TableCell>
              <TableCell className={bankStyles.accountTableCell}>Debit</TableCell>
              <TableCell className={bankStyles.accountTableCell}>Active</TableCell>
              <TableCell className={bankStyles.accountTableCell}>06/2024</TableCell>
              <TableCell className={bankStyles.accountTableCell}>USD</TableCell>
              <TableCell className={bankStyles.accountTableCell}>1,598,000</TableCell>
              <TableCell className={bankStyles.accountTableCell}><Badge className={bankStyles.defaultPayment}>Default</Badge></TableCell>
            </TableRow>
            <TableRow className={bankStyles.paddingRow} />
            <TableRow
              // sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              className={cx(bankStyles.accountTableRow, styles.mb4)}
            >
              <TableCell className={cx(bankStyles.accountTableCell, styles.pl5)}>
                <Box className={bankStyles.cardContainer}>
                  <img src='/assets/images/payments/google-pay.png' width={52} height={36} alt='Not Found' />
                  Google Pay
                </Box>
              </TableCell>
              <TableCell className={bankStyles.accountTableCell}>Debit</TableCell>
              <TableCell className={bankStyles.accountTableCell}>Active</TableCell>
              <TableCell className={bankStyles.accountTableCell}>06/2024</TableCell>
              <TableCell className={bankStyles.accountTableCell}>USD</TableCell>
              <TableCell className={bankStyles.accountTableCell}>1,598,000</TableCell>
              <TableCell className={bankStyles.accountTableCell}><Badge className={bankStyles.defaultPayment}>Default</Badge></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Button variant='contained' className={bankStyles.addNewCardButton} onClick={() => setShowAddCardModal(true)}><Add className={styles.mr10px} sx={{ fontSize: '20px' }} /> Add New Card</Button>
    </Box>
    <Box className={cx(bankStyles.historyLabelContainer, styles.mb6)}>
      <Typography className={bankStyles.transactionHistoryLabel}>Transaction History</Typography>
      <Box className={bankStyles.filterContainer}>
        <Typography className={bankStyles.filterLabel}>Type</Typography>
        <SearchSelect value={type} onChange={(value: string) => setType(value)} className={cx(bankStyles.filterSelect, styles.mr7)} options={[{ label: 'All', value: 'all' }, { label: 'Type 1', value: 'type1' }, { label: 'Type 2', value: 'type2' }]} />
        <Typography className={bankStyles.filterLabel}>Asset</Typography>
        <SearchSelect value={asset} onChange={(value: string) => setAsset(value)} className={cx(bankStyles.filterSelect, styles.mr7)} options={[{ label: 'All', value: 'all' }, { label: 'Asset 1', value: 'asset1' }, { label: 'Asset 2', value: 'asset2' }]} />
        <Typography className={bankStyles.filterLabel} >Status</Typography>
        <SearchSelect value={status} onChange={(value: string) => setStatus(value)} className={cx(bankStyles.filterSelect)} options={[{ label: 'All', value: 'all' }, { label: 'Status 1', value: 'status1' }, { label: 'Status 2', value: 'status2' }]} />
      </Box>
    </Box>
    <Box className={bankStyles.tableWrapper}>
      <TableContainer component={Paper} className={bankStyles.tableContainer}>
        <Table sx={{ minWidth: 650 }} aria-label='simple table'>
          <TableHead className={bankStyles.tableHeader}>
            <TableRow>
              <TableCell className={bankStyles.tableHeaderCell}>Date</TableCell>
              <TableCell className={bankStyles.tableHeaderCell}>Asset</TableCell>
              <TableCell className={bankStyles.tableHeaderCell}>Amount</TableCell>
              <TableCell className={bankStyles.tableHeaderCell}>Transaction</TableCell>
              <TableCell className={cx(bankStyles.tableHeaderCell, styles.borderRightNone)}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bankStyles.tableCell}>
                <Box className={bankStyles.tableDateCell}>
                  <Typography className={bankStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={bankStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(bankStyles.tableCell)}>
                <Box className={bankStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' alt='Not Found' width={28} height={28} />
                  Bitcoin
                </Box>
              </TableCell>
              <TableCell className={bankStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={bankStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={cx(bankStyles.tableCell, bankStyles.txPending)}>Pending</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bankStyles.tableCell}>
                <Box className={bankStyles.tableDateCell}>
                  <Typography className={bankStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={bankStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(bankStyles.tableCell)}>
                <Box className={bankStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' alt='Not Found' width={28} height={28} />
                  Ethereum
                </Box>
              </TableCell>
              <TableCell className={bankStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={bankStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={cx(bankStyles.tableCell, bankStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bankStyles.tableCell}>
                <Box className={bankStyles.tableDateCell}>
                  <Typography className={bankStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={bankStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(bankStyles.tableCell)}>
                <Box className={bankStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' alt='Not Found' width={28} height={28} />
                  BNB
                </Box>
              </TableCell>
              <TableCell className={bankStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={bankStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={cx(bankStyles.tableCell, bankStyles.txFailed)}>Failed</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bankStyles.tableCell}>
                <Box className={bankStyles.tableDateCell}>
                  <Typography className={bankStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={bankStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(bankStyles.tableCell)}>
                <Box className={bankStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' alt='Not Found' width={28} height={28} />
                  USDT
                </Box>
              </TableCell>
              <TableCell className={bankStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={bankStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={cx(bankStyles.tableCell, bankStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bankStyles.tableCell}>
                <Box className={bankStyles.tableDateCell}>
                  <Typography className={bankStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={bankStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(bankStyles.tableCell)}>
                <Box className={bankStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/52.png' alt='Not Found' width={28} height={28} />
                  XRP
                </Box>
              </TableCell>
              <TableCell className={bankStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={bankStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={cx(bankStyles.tableCell, bankStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bankStyles.tableCell}>
                <Box className={bankStyles.tableDateCell}>
                  <Typography className={bankStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={bankStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(bankStyles.tableCell)}>
                <Box className={bankStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' alt='Not Found' width={28} height={28} />
                  Bitcoin
                </Box>
              </TableCell>
              <TableCell className={bankStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={bankStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={cx(bankStyles.tableCell, bankStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bankStyles.tableCell}>
                <Box className={bankStyles.tableDateCell}>
                  <Typography className={bankStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={bankStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(bankStyles.tableCell)}>
                <Box className={bankStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' alt='Not Found' width={28} height={28} />
                  Ethereum
                </Box>
              </TableCell>
              <TableCell className={bankStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={bankStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={cx(bankStyles.tableCell, bankStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bankStyles.tableCell}>
                <Box className={bankStyles.tableDateCell}>
                  <Typography className={bankStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={bankStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(bankStyles.tableCell)}>
                <Box className={bankStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' alt='Not Found' width={28} height={28} />
                  BNB
                </Box>
              </TableCell>
              <TableCell className={bankStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={bankStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={cx(bankStyles.tableCell, bankStyles.txComplete)}>Complete</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bankStyles.tableCell}>
                <Box className={bankStyles.tableDateCell}>
                  <Typography className={bankStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={bankStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(bankStyles.tableCell)}>
                <Box className={bankStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' alt='Not Found' width={28} height={28} />
                  USDT
                </Box>
              </TableCell>
              <TableCell className={bankStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={bankStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={cx(bankStyles.tableCell, bankStyles.txFailed)}>Failed</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={bankStyles.tableCell}>
                <Box className={bankStyles.tableDateCell}>
                  <Typography className={bankStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={bankStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(bankStyles.tableCell)}>
                <Box className={bankStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/52.png' alt='Not Found' width={28} height={28} />
                  XRP
                </Box>
              </TableCell>
              <TableCell className={bankStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={bankStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={cx(bankStyles.tableCell, bankStyles.txFailed)}>Failed</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <Box className={bankStyles.bottomContainer}>
        <Typography className={bankStyles.pages}>Show Page 1 of 4</Typography>
        <Box className={bankStyles.paginationContainer}>
          <Box className={cx(bankStyles.pageButton, styles.mr5)}><KeyboardArrowLeft sx={{ fontSize: '20px' }} /></Box>
          <Box className={cx(bankStyles.pageButton, styles.mr2, bankStyles.activePage)}><Typography className={bankStyles.pageLetter}>1</Typography></Box>
          <Box className={cx(bankStyles.pageButton, styles.mr2)}><Typography className={bankStyles.pageLetter}>2</Typography></Box>
          <Box className={cx(bankStyles.pageButton, styles.mr2)}><Typography className={bankStyles.pageLetter}>3</Typography></Box>
          <Box className={cx(bankStyles.pageButton, styles.mr2)}><Typography className={bankStyles.pageLetter}>4</Typography></Box>
          ...
          <Box className={cx(bankStyles.pageButton, styles.ml2)}><KeyboardArrowRight sx={{ fontSize: '20px' }} /></Box>
        </Box>
      </Box>
    </Box>
    <AddCardModal open={showAddCardModal} onClose={() => setShowAddCardModal(false)} onSubmit={() => setShowAddCardModal(false)} />
  </Box>
}

export default Bank