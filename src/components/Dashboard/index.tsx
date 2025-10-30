import { useState } from 'react'
import { Box, Button, Typography, Chip } from '@mui/material'
import cx from 'classnames'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
} from 'chart.js'

import WithdrawModal from './WithdrawModal'
import PaymentModal from './PaymentModal'
import ConfirmationModal from './PaymentModal/ConfirmationModal'
import PaymentCompleteModal from './PaymentModal/PaymentCompleteModal'

import styles from '@/styles/common.module.scss'
import dashboardStyles from './index.module.scss'

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Legend, Tooltip)

const CryptoChart = () => {
  const data = {
    labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'],
    datasets: [
      {
        label: 'Bitcoin (BTC)',
        data: [1000, 2000, 3000, 4000, 5000, 7000, 6000, 8000, 9000, 8000],
        borderColor: '#FFA500',
        backgroundColor: 'rgba(255, 165, 0, 0.2)',
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
      },
      {
        label: 'Ethereum (ETH)',
        data: [800, 1200, 2000, 3000, 4000, 6000, 7000, 5000, 3000, 2000],
        borderColor: '#0000FF',
        backgroundColor: 'rgba(0, 0, 255, 0.2)',
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
      },
      {
        label: 'Others',
        data: [500, 600, 700, 800, 900, 1100, 1000, 900, 700, 500],
        borderColor: '#008000',
        backgroundColor: 'rgba(0, 128, 0, 0.2)',
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
      },
    ],
  }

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
          color: '#f0f0f0',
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
  }

  return (
    <Box className={cx(styles.mb10, styles.bgWhite, styles.p6, styles.borderRadius4)}>
      <Typography className={cx(styles.fontBold, styles.mb10, dashboardStyles.cryptoChartTitle)}>
        Crypto chart
      </Typography>
      <Line data={data} options={options} />
    </Box>
  )
}

const Dashboard = () => {
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)
  const [showPaymentCompleteModal, setShowPaymentCompleteModal] = useState(false)

  const submitPayment = () => {
    setShowPaymentModal(false)
    setShowConfirmationModal(true)
  }

  const confirmPayment = () => {
    setShowConfirmationModal(false)
    setShowPaymentCompleteModal(true)
  }

  return <Box className={cx(dashboardStyles.dashboardContainer, styles.mb7)}>
    <Box className={dashboardStyles.favoritesTitleContainer}>
      <Typography className={dashboardStyles.pageHeader}>My Favorites</Typography>
      <Button variant='contained' className={dashboardStyles.addFavoritesButton}>Add Favorites</Button>
    </Box>
    <Box className={dashboardStyles.favoritesContainer}>
      <Box className={dashboardStyles.favorite}>
        <img src='/assets/images/utilities/electricity.png' className={dashboardStyles.favoriteImg} />
        <Typography className={dashboardStyles.favoritesLabel}>Electricity</Typography>
        <img src='/assets/images/heart.png' width={24} height={24} className={dashboardStyles.heartImg} />
      </Box>
      <Box className={dashboardStyles.favorite}>
        <img src='/assets/images/utilities/gas.png' className={dashboardStyles.favoriteImg} />
        <Typography className={dashboardStyles.favoritesLabel}>Gas</Typography>
        <img src='/assets/images/heart.png' width={24} height={24} className={dashboardStyles.heartImg} />
      </Box>
      <Box className={dashboardStyles.favorite}>
        <img src='/assets/images/utilities/water.png' className={dashboardStyles.favoriteImg} />
        <Typography className={dashboardStyles.favoritesLabel}>Water</Typography>
        <img src='/assets/images/heart.png' width={24} height={24} className={dashboardStyles.heartImg} />
      </Box>
      <Box className={dashboardStyles.favorite}>
        <img src='/assets/images/utilities/internet.png' className={dashboardStyles.favoriteImg} />
        <Typography className={dashboardStyles.favoritesLabel}>Internet</Typography>
        <img src='/assets/images/heart.png' width={24} height={24} className={dashboardStyles.heartImg} />
      </Box>
      <Box className={dashboardStyles.favorite}>
        <img src='/assets/images/utilities/telephone.png' className={dashboardStyles.favoriteImg} />
        <Typography className={dashboardStyles.favoritesLabel}>Telephone</Typography>
        <img src='/assets/images/heart.png' width={24} height={24} className={dashboardStyles.heartImg} />
      </Box>
    </Box>
    <Box className={styles.mb7}>
      <Typography className={dashboardStyles.pageHeader}>Portfolio Overview</Typography>
    </Box>
    <Box className={cx(dashboardStyles.assetInfo, styles.mb10)}>
      <Box className={cx(dashboardStyles.totalCryptoValue, styles.flexGrow2)}>
        <Box className={cx(styles.justifyContentBetween, styles.alignItemsCenter)}>
          <Typography className={dashboardStyles.totalCryptoValueLabel}>Total Crypto Value</Typography>
          <Chip className={styles.apr} label='+7.45% APR' />
        </Box>
        <Box className={cx(styles.justifyContentBetween, styles.alignItemsCenter)}>
          <Typography className={dashboardStyles.totalValueNumber}>$10,500</Typography>
          <Box className={dashboardStyles.coinList}>
            <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' width={56} height={56} alt='Not Found' />
            <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' width={56} height={56} alt='Not Found' />
            <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' width={56} height={56} alt='Not Found' />
            <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' width={56} height={56} alt='Not Found' />
          </Box>
        </Box>
      </Box>
      <Box className={cx(dashboardStyles.totalCryptoValue, styles.flexGrow1)}>
        <img className={styles.mb6} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' width={56} height={56} alt='Not Found' />
        <Typography className={cx(dashboardStyles.weakCoinName, styles.mb2)}>Bitcoin (BTC)</Typography>
        <Box className={cx(styles.justifyContentBetween, styles.alignItemsCenter)}>
          <Typography className={dashboardStyles.coinPrice}>$8,000</Typography>
          <Chip className={styles.apr} label='+7.45% APR' />
        </Box>
      </Box>
      <Box className={cx(dashboardStyles.totalCryptoValue, styles.flexGrow1)}>
        <img className={styles.mb6} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' width={56} height={56} alt='Not Found' />
        <Typography className={cx(dashboardStyles.weakCoinName, styles.mb2)}>Ethereum (ETH)</Typography>
        <Box className={cx(styles.justifyContentBetween, styles.alignItemsCenter)}>
          <Typography className={dashboardStyles.coinPrice}>$2,000</Typography>
          <Chip className={styles.apr} label='+7.45% APR' />
        </Box>
      </Box>
      <Box className={cx(dashboardStyles.totalCryptoValue, styles.flexGrow1)}>
        <Box className={cx(dashboardStyles.coinList, styles.mb6)}>
          <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' width={56} height={56} alt='Not Found' />
          <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' width={56} height={56} alt='Not Found' />
          <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' width={56} height={56} alt='Not Found' />
          <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' width={56} height={56} alt='Not Found' />
        </Box>
        <Typography className={cx(dashboardStyles.weakCoinName, styles.mb2)}>Other Altcoins</Typography>
        <Typography className={dashboardStyles.coinPrice}>$500</Typography>
      </Box>
    </Box>
    <CryptoChart />
    <Box className={styles.mb7}>
      <Typography className={cx(dashboardStyles.pageHeader, styles.mb7)}>Key Sections</Typography>
    </Box>
    <Box className={dashboardStyles.keySectionsContainer}>
      <Box className={dashboardStyles.keySection}>
        <Box className={styles.innerSection}>
          <img className={styles.mb6} src='/assets/images/chart.png' alt='Not Found' width={80} height={80} />
          <Typography className={cx(dashboardStyles.keySectionTitle, styles.mb3)}>Trading</Typography>
          <Typography className={cx(dashboardStyles.keySectionDescription, styles.mb7)}>Buy, sell, or exchange assets with ease</Typography>
        </Box>
        <Button className={dashboardStyles.keySectionAction} onClick={() => setShowWithdrawModal(true)}>Start Trading</Button>
      </Box>
      <Box className={dashboardStyles.keySection}>
        <img className={styles.mb6} src='/assets/images/dollar.png' alt='Not Found' width={80} height={80} />
        <Typography className={cx(dashboardStyles.keySectionTitle, styles.mb3)}>Withdraw Funds</Typography>
        <Typography className={cx(dashboardStyles.keySectionDescription, styles.mb7)}>Easily transfer your funds to your bank account or wallet</Typography>
        <Button className={dashboardStyles.keySectionAction}>Withdraw Now</Button>
      </Box>
      <Box className={dashboardStyles.keySection}>
        <img className={styles.mb6} src='/assets/images/wallet.png' alt='Not Found' width={80} height={80} />
        <Typography className={cx(dashboardStyles.keySectionTitle, styles.mb3)}>Payments</Typography>
        <Typography className={cx(dashboardStyles.keySectionDescription, styles.mb7)}>Pay bills, transfer money, or make purchases</Typography>
        <Button className={dashboardStyles.keySectionAction} onClick={() => setShowPaymentModal(true)}>Make a Payment</Button>
      </Box>
      <Box className={dashboardStyles.keySection}>
        <img className={styles.mb6} src='/assets/images/calendar.png' alt='Not Found' width={80} height={80} />
        <Typography className={cx(dashboardStyles.keySectionTitle, styles.mb3)}>Book a Service</Typography>
        <Typography className={cx(dashboardStyles.keySectionDescription, styles.mb7)}>Schedule flights, hotels, and other services quickly</Typography>
        <Button className={dashboardStyles.keySectionAction}>Book Now</Button>
      </Box>
    </Box>
    <WithdrawModal open={showWithdrawModal} onClose={() => setShowWithdrawModal(false)} />
    <PaymentModal open={showPaymentModal} onClose={() => setShowPaymentModal(false)} onSubmit={submitPayment} />
    <ConfirmationModal open={showConfirmationModal} onClose={() => setShowConfirmationModal(false)} onSubmit={confirmPayment} />
    <PaymentCompleteModal open={showPaymentCompleteModal} onClose={() => setShowPaymentCompleteModal(false)} />
  </Box>
}

export default Dashboard