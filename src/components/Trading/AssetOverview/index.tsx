import { useState } from "react"
import { Box, Button, Chip, Divider, IconButton, InputAdornment, TextField, Typography } from "@mui/material"
import { AddCircleOutline, RemoveCircleOutline } from "@mui/icons-material"
import cx from 'classnames'
import { Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
} from "chart.js"

import VerificationModal from './VerificationModal'
import ConfirmationModal from './ConfirmationModal'
import CompletedModal from './CompletedModal'

import assetsStyles from './index.module.scss'
import styles from '../../../styles/common.module.scss'

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Legend, Tooltip);

const CryptoChart = () => {
  const data = {
    labels: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT"],
    datasets: [
      {
        label: "Bitcoin (BTC)",
        data: [1000, 2000, 3000, 4000, 5000, 7000, 6000, 8000, 9000, 8000],
        borderColor: "#FFA500",
        backgroundColor: "rgba(255, 165, 0, 0.2)",
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
      },
      {
        label: "Ethereum (ETH)",
        data: [800, 1200, 2000, 3000, 4000, 6000, 7000, 5000, 3000, 2000],
        borderColor: "#0000FF",
        backgroundColor: "rgba(0, 0, 255, 0.2)",
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
      },
      {
        label: "Others",
        data: [500, 600, 700, 800, 900, 1100, 1000, 900, 700, 500],
        borderColor: "#008000",
        backgroundColor: "rgba(0, 128, 0, 0.2)",
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          usePointStyle: true,
        },
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      y: {
        grid: {
          drawBorder: false,
          color: "#f0f0f0",
        },
        ticks: {
          stepSize: 1000,
          callback: (value: any) => `$${value.toLocaleString()}`,
        },
      },
      x: {
        grid: {
          drawBorder: false,
          display: false,
        },
      },
    },
  };

  return (
    <Box className={cx(styles.mb10, styles.bgWhite, styles.p6, styles.borderRadius4)}>
      <Typography className={cx(styles.fontBold, styles.mb10, assetsStyles.cryptoChartTitle)}>
        Crypto chart
      </Typography>
      <Line data={data} options={options} />
    </Box>
  );
};

const AssetOverview = () => {
  const [showVerifyModal, setShowVerifyModal] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [showCompletedModal, setShowCompletedModal] = useState(false)

  return <Box className={assetsStyles.assetOverviewContainer}>
    <Typography className={cx(assetsStyles.assetOverviewTitle, styles.mb7)}>Asset Overview</Typography>
    <Box className={assetsStyles.panelsContainer}>
      <Box className={assetsStyles.leftPanel}>
        <Box className={cx(assetsStyles.cryptoValuePanel, styles.mb7)}>
          <Typography className={assetsStyles.totalCryptoValue}>Total Crypto Value</Typography>
          <Divider orientation="horizontal" flexItem className={cx(assetsStyles.cryptoValueDivider, styles.mb7)} />
          <Box className={cx(assetsStyles.cryptoValuePricePanel, styles.mb12)}>
            <Typography className={assetsStyles.cryptoValuePrice}>$10,500</Typography>
            <Chip className={styles.apr} label="+7.45% APR" />
          </Box>
          <Box className={assetsStyles.coinList}>
            <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' width={44} height={44} alt='Not Found' />
            <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' width={44} height={44} alt='Not Found' />
            <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' width={44} height={44} alt='Not Found' />
            <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' width={44} height={44} alt='Not Found' />
          </Box>
        </Box>
        <Box className={cx(assetsStyles.assetList, styles.mb4)}>
          <Typography className={cx(assetsStyles.assetListLabel, styles.mb5)}>List of Assets</Typography>
          <Box className={cx(assetsStyles.coinItem, assetsStyles.coinBorderBottom)}>
            <Box className={assetsStyles.coinInfo}>
              <img className={styles.mr3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' width={40} height={40} alt='Not Found' />
              <Box className={assetsStyles.coinName}>
                <Typography className={assetsStyles.coinSymbol}>BTC</Typography>
                <Typography className={assetsStyles.coinPrice}>$8,000.00</Typography>
              </Box>
            </Box>
            <Typography className={assetsStyles.coinAmount}>1.08005000</Typography>
          </Box>
          <Box className={cx(assetsStyles.coinItem, assetsStyles.coinBorderBottom)}>
            <Box className={assetsStyles.coinInfo}>
              <img className={styles.mr3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' width={40} height={40} alt='Not Found' />
              <Box className={assetsStyles.coinName}>
                <Typography className={assetsStyles.coinSymbol}>ETH</Typography>
                <Typography className={assetsStyles.coinPrice}>$2,000.00</Typography>
              </Box>
            </Box>
            <Typography className={assetsStyles.coinAmount}>1.08005000</Typography>
          </Box>
          <Box className={cx(assetsStyles.coinItem, assetsStyles.coinBorderBottom)}>
            <Box className={assetsStyles.coinInfo}>
              <img className={styles.mr3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' width={40} height={40} alt='Not Found' />
              <Box className={assetsStyles.coinName}>
                <Typography className={assetsStyles.coinSymbol}>BNB</Typography>
                <Typography className={assetsStyles.coinPrice}>$200.00</Typography>
              </Box>
            </Box>
            <Typography className={assetsStyles.coinAmount}>1.08005000</Typography>
          </Box>
          <Box className={cx(assetsStyles.coinItem, assetsStyles.coinBorderBottom)}>
            <Box className={assetsStyles.coinInfo}>
              <img className={styles.mr3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' width={40} height={40} alt='Not Found' />
              <Box className={assetsStyles.coinName}>
                <Typography className={assetsStyles.coinSymbol}>USDT</Typography>
                <Typography className={assetsStyles.coinPrice}>$1.00</Typography>
              </Box>
            </Box>
            <Typography className={assetsStyles.coinAmount}>1.08005000</Typography>
          </Box>
          <Box className={assetsStyles.coinItem}>
            <Box className={assetsStyles.coinInfo}>
              <img className={styles.mr3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/52.png' width={40} height={40} alt='Not Found' />
              <Box className={assetsStyles.coinName}>
                <Typography className={assetsStyles.coinSymbol}>XRP</Typography>
                <Typography className={assetsStyles.coinPrice}>$100.00</Typography>
              </Box>
            </Box>
            <Typography className={assetsStyles.coinAmount}>1.08005000</Typography>
          </Box>
        </Box>
        <Button className={assetsStyles.addMoreButton}>+ Add More</Button>
      </Box>
      <Box className={assetsStyles.rightPanel}>
        <Box>
          <CryptoChart />
        </Box>
        <Box className={assetsStyles.tradeActionPanelGroup}>
          <Box className={assetsStyles.tradeActionPanel}>
            <Typography className={assetsStyles.tradeActionTitle}>Buy LTC/BTC</Typography>
            <Box className={assetsStyles.tradeFieldGroup}>
              <Box className={assetsStyles.tradeField}>
                <Typography className={cx(assetsStyles.tradeFieldName, styles.mb3)}>Price</Typography>
                <TextField placeholder='0.00' type='number' className={`${assetsStyles.tradeActionInput} ${styles.mb6}`} slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position='end'>
                        <Box className={assetsStyles.plusMinusIconGroup}>
                          <IconButton aria-label="minus">
                            <RemoveCircleOutline sx={{ fontSize: '20px', color: '#53535B' }} />
                          </IconButton>
                          <IconButton aria-label="plus">
                            <AddCircleOutline sx={{ fontSize: '20px', color: '#53535B' }} />
                          </IconButton>
                        </Box>
                      </InputAdornment>
                    ),
                  },
                }} variant='outlined' />
              </Box>
              <Box className={assetsStyles.tradeField}>
                <Typography className={cx(assetsStyles.tradeFieldName, styles.mb3)}>Amount</Typography>
                <TextField placeholder='0.00' type='number' className={`${assetsStyles.tradeActionInput} ${styles.mb6}`} slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position='end'>
                        <Box className={assetsStyles.plusMinusIconGroup}>
                          <IconButton aria-label="minus">
                            <RemoveCircleOutline sx={{ fontSize: '20px', color: '#53535B' }} />
                          </IconButton>
                          <IconButton aria-label="plus">
                            <AddCircleOutline sx={{ fontSize: '20px', color: '#53535B' }} />
                          </IconButton>
                        </Box>
                      </InputAdornment>
                    ),
                  },
                }} variant='outlined' />
              </Box>
            </Box>
            <Button className={assetsStyles.tradeActionButton} onClick={() => setShowVerifyModal(true)}>Buy</Button>
          </Box>
          <Box className={assetsStyles.tradeActionPanel}>
            <Typography className={assetsStyles.tradeActionTitle}>Sell LTC/BTC</Typography>
            <Box className={assetsStyles.tradeFieldGroup}>
              <Box className={assetsStyles.tradeField}>
                <Typography className={cx(assetsStyles.tradeFieldName, styles.mb3)}>Price</Typography>
                <TextField placeholder='0.00' type='number' className={`${assetsStyles.tradeActionInput} ${styles.mb6}`} slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position='end'>
                        <Box className={assetsStyles.plusMinusIconGroup}>
                          <IconButton aria-label="minus">
                            <RemoveCircleOutline sx={{ fontSize: '20px', color: '#53535B' }} />
                          </IconButton>
                          <IconButton aria-label="plus">
                            <AddCircleOutline sx={{ fontSize: '20px', color: '#53535B' }} />
                          </IconButton>
                        </Box>
                      </InputAdornment>
                    ),
                  },
                }} variant='outlined' />
              </Box>
              <Box className={assetsStyles.tradeField}>
                <Typography className={cx(assetsStyles.tradeFieldName, styles.mb3)}>Amount</Typography>
                <TextField placeholder='0.00' type='number' className={`${assetsStyles.tradeActionInput} ${styles.mb6}`} slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position='end'>
                        <Box className={assetsStyles.plusMinusIconGroup}>
                          <IconButton aria-label="minus">
                            <RemoveCircleOutline sx={{ fontSize: '20px', color: '#53535B' }} />
                          </IconButton>
                          <IconButton aria-label="plus">
                            <AddCircleOutline sx={{ fontSize: '20px', color: '#53535B' }} />
                          </IconButton>
                        </Box>
                      </InputAdornment>
                    ),
                  },
                }} variant='outlined' />
              </Box>
            </Box>
            <Button className={assetsStyles.tradeActionButton} onClick={() => setShowVerifyModal(true)}>Sell</Button>
          </Box>
        </Box>
      </Box>
    </Box>
    <VerificationModal open={showVerifyModal} onClose={() => setShowVerifyModal(false)} onSubmit={() => {
      setShowVerifyModal(false)
      setShowConfirmModal(true)
    }} />
    <ConfirmationModal open={showConfirmModal} onClose={() => setShowConfirmModal(false)} onSubmit={() => {
      setShowConfirmModal(false)
      setShowCompletedModal(true)
    }} />
    <CompletedModal open={showCompletedModal} onClose={() => setShowCompletedModal(false)} />
  </Box>
}

export default AssetOverview