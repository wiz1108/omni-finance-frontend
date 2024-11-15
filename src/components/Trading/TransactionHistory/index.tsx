import { useState } from "react"
import { Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material"
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material"
import cx from 'classnames'

import SearchSelect from "./SearchSelect"

import styles from '../../../styles/common.module.scss'
import transactionsStyles from './index.module.scss'

const TransactionHistory = () => {
  const [type, setType] = useState('all')
  const [asset, setAsset] = useState('all')
  const [status, setStatus] = useState('all')

  return <Box className={transactionsStyles.transactionHistoryContainer}>
    <Box className={cx(transactionsStyles.topContainer, styles.mb7)}>
      <Typography className={transactionsStyles.title}>Transaction History</Typography>
      <Box className={transactionsStyles.filterContainer}>
        <Typography className={transactionsStyles.filterLabel}>Type</Typography>
        <SearchSelect value={type} onChange={(value: string) => setType(value)} className={cx(transactionsStyles.filterSelect, styles.mr7)} options={[{ label: 'All', value: 'all' }, { label: 'Type 1', value: 'type1' }, { label: 'Type 2', value: 'type2' }]} />
        <Typography className={transactionsStyles.filterLabel}>Asset</Typography>
        <SearchSelect value={asset} onChange={(value: string) => setAsset(value)} className={cx(transactionsStyles.filterSelect, styles.mr7)} options={[{ label: 'All', value: 'all' }, { label: 'Asset 1', value: 'asset1' }, { label: 'Asset 2', value: 'asset2' }]} />
        <Typography className={transactionsStyles.filterLabel} >Status</Typography>
        <SearchSelect value={status} onChange={(value: string) => setStatus(value)} className={cx(transactionsStyles.filterSelect)} options={[{ label: 'All', value: 'all' }, { label: 'Status 1', value: 'status1' }, { label: 'Status 2', value: 'status2' }]} />
      </Box>
    </Box>
    <Box className={transactionsStyles.tableWrapper}>
      <TableContainer component={Paper} className={transactionsStyles.tableContainer}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table" className={transactionsStyles.table}>
          <TableHead className={transactionsStyles.tableHeader}>
            <TableRow>
              <TableCell className={transactionsStyles.tableHeaderCell}>Type</TableCell>
              <TableCell className={transactionsStyles.tableHeaderCell}>Date</TableCell>
              <TableCell className={transactionsStyles.tableHeaderCell}>Asset</TableCell>
              <TableCell className={transactionsStyles.tableHeaderCell}>Amount</TableCell>
              <TableCell className={transactionsStyles.tableHeaderCell}>Transaction</TableCell>
              <TableCell className={cx(transactionsStyles.tableHeaderCell, styles.borderRightNone)}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={transactionsStyles.tableCell}>Buy</TableCell>
              <TableCell className={transactionsStyles.tableCell}>
                <Box className={transactionsStyles.tableDateCell}>
                  <Typography className={transactionsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={transactionsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(transactionsStyles.tableCell)}>
                <Box className={transactionsStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' alt='Not Found' width={28} height={28} />
                  Bitcoin
                </Box>
              </TableCell>
              <TableCell className={transactionsStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={transactionsStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={transactionsStyles.tableCell}>Received</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={transactionsStyles.tableCell}>Sell</TableCell>
              <TableCell className={transactionsStyles.tableCell}>
                <Box className={transactionsStyles.tableDateCell}>
                  <Typography className={transactionsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={transactionsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(transactionsStyles.tableCell)}>
                <Box className={transactionsStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' alt='Not Found' width={28} height={28} />
                  Ethereum
                </Box>
              </TableCell>
              <TableCell className={transactionsStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={transactionsStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={transactionsStyles.tableCell}>Send</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={transactionsStyles.tableCell}>Buy</TableCell>
              <TableCell className={transactionsStyles.tableCell}>
                <Box className={transactionsStyles.tableDateCell}>
                  <Typography className={transactionsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={transactionsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(transactionsStyles.tableCell)}>
                <Box className={transactionsStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' alt='Not Found' width={28} height={28} />
                  BNB
                </Box>
              </TableCell>
              <TableCell className={transactionsStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={transactionsStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={transactionsStyles.tableCell}>Received</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={transactionsStyles.tableCell}>Buy</TableCell>
              <TableCell className={transactionsStyles.tableCell}>
                <Box className={transactionsStyles.tableDateCell}>
                  <Typography className={transactionsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={transactionsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(transactionsStyles.tableCell)}>
                <Box className={transactionsStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' alt='Not Found' width={28} height={28} />
                  USDT
                </Box>
              </TableCell>
              <TableCell className={transactionsStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={transactionsStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={transactionsStyles.tableCell}>Received</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={transactionsStyles.tableCell}>Buy</TableCell>
              <TableCell className={transactionsStyles.tableCell}>
                <Box className={transactionsStyles.tableDateCell}>
                  <Typography className={transactionsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={transactionsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(transactionsStyles.tableCell)}>
                <Box className={transactionsStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/52.png' alt='Not Found' width={28} height={28} />
                  XRP
                </Box>
              </TableCell>
              <TableCell className={transactionsStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={transactionsStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={transactionsStyles.tableCell}>Received</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={transactionsStyles.tableCell}>Sell</TableCell>
              <TableCell className={transactionsStyles.tableCell}>
                <Box className={transactionsStyles.tableDateCell}>
                  <Typography className={transactionsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={transactionsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(transactionsStyles.tableCell)}>
                <Box className={transactionsStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' alt='Not Found' width={28} height={28} />
                  Bitcoin
                </Box>
              </TableCell>
              <TableCell className={transactionsStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={transactionsStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={transactionsStyles.tableCell}>Received</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={transactionsStyles.tableCell}>Sell</TableCell>
              <TableCell className={transactionsStyles.tableCell}>
                <Box className={transactionsStyles.tableDateCell}>
                  <Typography className={transactionsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={transactionsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(transactionsStyles.tableCell)}>
                <Box className={transactionsStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' alt='Not Found' width={28} height={28} />
                  Ethereum
                </Box>
              </TableCell>
              <TableCell className={transactionsStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={transactionsStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={transactionsStyles.tableCell}>Send</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={transactionsStyles.tableCell}>Sell</TableCell>
              <TableCell className={transactionsStyles.tableCell}>
                <Box className={transactionsStyles.tableDateCell}>
                  <Typography className={transactionsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={transactionsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(transactionsStyles.tableCell)}>
                <Box className={transactionsStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' alt='Not Found' width={28} height={28} />
                  BNB
                </Box>
              </TableCell>
              <TableCell className={transactionsStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={transactionsStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={transactionsStyles.tableCell}>Received</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={transactionsStyles.tableCell}>Buy</TableCell>
              <TableCell className={transactionsStyles.tableCell}>
                <Box className={transactionsStyles.tableDateCell}>
                  <Typography className={transactionsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={transactionsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(transactionsStyles.tableCell)}>
                <Box className={transactionsStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' alt='Not Found' width={28} height={28} />
                  USDT
                </Box>
              </TableCell>
              <TableCell className={transactionsStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={transactionsStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={transactionsStyles.tableCell}>Received</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={transactionsStyles.tableCell}>Sell</TableCell>
              <TableCell className={transactionsStyles.tableCell}>
                <Box className={transactionsStyles.tableDateCell}>
                  <Typography className={transactionsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={transactionsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cx(transactionsStyles.tableCell)}>
                <Box className={transactionsStyles.transactionAsset}>
                  <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/52.png' alt='Not Found' width={28} height={28} />
                  XRP
                </Box>
              </TableCell>
              <TableCell className={transactionsStyles.tableCell}>0.3142 BTC</TableCell>
              <TableCell className={transactionsStyles.tableCell}>0x122454842141</TableCell>
              <TableCell className={transactionsStyles.tableCell}>Send</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <Box className={transactionsStyles.bottomContainer}>
        <Typography className={transactionsStyles.pages}>Show Page 1 of 4</Typography>
        <Box className={transactionsStyles.paginationContainer}>
          <Box className={cx(transactionsStyles.pageButton, styles.mr5)}><KeyboardArrowLeft sx={{ fontSize: '20px' }} /></Box>
          <Box className={cx(transactionsStyles.pageButton, styles.mr2, transactionsStyles.activePage)}><Typography className={transactionsStyles.pageLetter}>1</Typography></Box>
          <Box className={cx(transactionsStyles.pageButton, styles.mr2)}><Typography className={transactionsStyles.pageLetter}>2</Typography></Box>
          <Box className={cx(transactionsStyles.pageButton, styles.mr2)}><Typography className={transactionsStyles.pageLetter}>3</Typography></Box>
          <Box className={cx(transactionsStyles.pageButton, styles.mr2)}><Typography className={transactionsStyles.pageLetter}>4</Typography></Box>
          ...
          <Box className={cx(transactionsStyles.pageButton, styles.ml2)}><KeyboardArrowRight sx={{ fontSize: '20px' }} /></Box>
        </Box>
      </Box>
    </Box>
  </Box>
}

export default TransactionHistory