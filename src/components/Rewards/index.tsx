import { useState } from 'react'
import cx from 'classnames'
import { Box, Button, Paper, Slider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material"

import PaymentModal from './PaymentModal'
import ConfirmationModal from './PaymentModal/ConfirmationModal'
import CompletedModal from './CompletedModal'

import rewardsStyles from './index.module.scss'
import styles from '../../styles/common.module.scss'

const Rewards = () => {
  const [value, setValue] = useState(50);
  const [openPaymentModal, setOpenPaymentModal] = useState(false)
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false)
  const [openCompletedModal, setOpenCompletedModal] = useState(false)

  return <Box className={rewardsStyles.container}>
    <Typography className={rewardsStyles.title}>Rewards</Typography>
    <Box className={rewardsStyles.valuePanels}>
      <Box className={rewardsStyles.leftPanel}>
        <Typography className={cx(rewardsStyles.numberValue, styles.mb4)}>1305</Typography>
        <Typography className={cx(rewardsStyles.valueName, styles.mb10)}>Rewards points</Typography>
        <Typography className={cx(rewardsStyles.point, styles.mb3)}>250 Points = $5</Typography>
        <Typography className={cx(rewardsStyles.point, styles.mb10)}>Redeemable Amount = $5.22</Typography>
        <Button variant='contained' className={rewardsStyles.claimButton} onClick={() => setOpenPaymentModal(true)}>Claim Interest</Button>
      </Box>
      <Box className={rewardsStyles.rightPanel}>
        <Box className={rewardsStyles.topRow}>
          <Box>
            <Typography className={rewardsStyles.numberValue}>5100</Typography>
            <Typography className={rewardsStyles.valueName}>Tier Points</Typography>
          </Box>
          <img src='/assets/images/objective.png' width={80} height={80} />
        </Box>
        <Box display="flex" flexDirection="column" alignItems="center">
          {/* Label */}

          {/* Slider */}
          <Box className={rewardsStyles.levelContainer}>
            <Typography className={rewardsStyles.tierPointLevel}>Silver</Typography>
            <Typography className={rewardsStyles.tierPointLevel}>Gold</Typography>
            <Typography className={rewardsStyles.tierPointLevel}>Platinum</Typography>
          </Box>
          <Box className={rewardsStyles.sliderContainer}>
            <Slider
              value={value}
              onChange={(_e, val) => {
                console.log('new value:', val)
                setValue(Array.isArray(val) ? val[0] : val)
              }}
              valueLabelDisplay="auto"  // Displays value on top of the slider thumb
              valueLabelFormat={(value) => `${value}`}  // Custom value format
              step={1}  // Adjust step if needed
              min={0}
              max={100}
              sx={{
                color: '#1976d2', // Change the color of the slider (blue in this case)
                height: 8,
                '& .MuiSlider-thumb': {
                  width: 30, // Thumb size
                  height: 30,
                  backgroundColor: '#fff', // Thumb color
                  border: '8px solid currentColor', // Border color for thumb
                  zIndex: 100
                },
                '& .MuiSlider-rail': {
                  opacity: 0.2, // Custom rail opacity
                  backgroundColor: '#bdbdbd', // Rail color
                },
                '& .MuiSlider-track': {
                  backgroundColor: '#1976d2', // Track color
                  height: '14px'
                },
              }}
            />
            <Box className={rewardsStyles.startThumb}></Box>
            <Box className={rewardsStyles.endThumb}></Box>
          </Box>
          <Box className={rewardsStyles.pointContainer}>
            <Typography className={rewardsStyles.tierPointLevel}>0</Typography>
            <Typography className={rewardsStyles.tierPointLevel}>5000</Typography>
            <Typography className={rewardsStyles.tierPointLevel}>10000 PTS</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
    <Typography className={rewardsStyles.redemptionHistoryLabel}>Redemption History</Typography>
    <Box className={rewardsStyles.tableWrapper}>
      <TableContainer component={Paper} className={rewardsStyles.tableContainer}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table" className={rewardsStyles.table}>
          <TableHead className={rewardsStyles.tableHeader}>
            <TableRow>
              <TableCell className={rewardsStyles.tableHeaderCell}>Date</TableCell>
              <TableCell className={rewardsStyles.tableHeaderCell}>Amount Redeemed</TableCell>
              <TableCell className={rewardsStyles.tableHeaderCell}>Method Used</TableCell>
              <TableCell className={cx(rewardsStyles.tableHeaderCell, styles.borderRightNone)}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={rewardsStyles.tableCell}>
                <Box className={rewardsStyles.tableDateCell}>
                  <Typography className={rewardsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={rewardsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={rewardsStyles.tableCell}>$50.00</TableCell>
              <TableCell className={rewardsStyles.tableCell}>Wallet Transfer</TableCell>
              <TableCell className={rewardsStyles.tableCell}>Completed</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={rewardsStyles.tableCell}>
                <Box className={rewardsStyles.tableDateCell}>
                  <Typography className={rewardsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={rewardsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={rewardsStyles.tableCell}>$50.00</TableCell>
              <TableCell className={rewardsStyles.tableCell}>Wallet Transfer</TableCell>
              <TableCell className={rewardsStyles.tableCell}>Completed</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={rewardsStyles.tableCell}>
                <Box className={rewardsStyles.tableDateCell}>
                  <Typography className={rewardsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={rewardsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={rewardsStyles.tableCell}>$50.00</TableCell>
              <TableCell className={rewardsStyles.tableCell}>Wallet Transfer</TableCell>
              <TableCell className={rewardsStyles.tableCell}>Completed</TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={rewardsStyles.tableCell}>
                <Box className={rewardsStyles.tableDateCell}>
                  <Typography className={rewardsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={rewardsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={rewardsStyles.tableCell}>$50.00</TableCell>
              <TableCell className={rewardsStyles.tableCell}>Wallet Transfer</TableCell>
              <TableCell className={rewardsStyles.tableCell}>Completed</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
    <PaymentModal open={openPaymentModal} onClose={() => setOpenPaymentModal(false)} onSubmit={() => {
      setOpenPaymentModal(false)
      setOpenConfirmationModal(true)
    }} />
    <ConfirmationModal open={openConfirmationModal} onClose={() => setOpenConfirmationModal(false)} onSubmit={() => {
      setOpenConfirmationModal(false)
      setOpenCompletedModal(true)
    }} />
    <CompletedModal open={openCompletedModal} onClose={() => setOpenCompletedModal(false)} />
  </Box>
}

export default Rewards