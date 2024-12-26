import cx from 'classnames'
import { Box, Button, Chip, Typography } from '@mui/material'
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
import { useState } from 'react'
import SelectAmountModal from './SelectAmountModal'
import PaymentModal from '@/components/Dashboard/PaymentModal'
import ConfirmationModal from '@/components/Dashboard/PaymentModal/ConfirmationModal'
import PaymentCompleteModal from '@/components/Dashboard/PaymentModal/PaymentCompleteModal'

import cryptoStyles from './index.module.scss'
import styles from '@/styles/common.module.scss'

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
      <Typography className={cx(styles.fontBold, styles.mb10, cryptoStyles.cryptoChartTitle)}>
        Crypto chart
      </Typography>
      <Line data={data} options={options} />
    </Box>
  )
}

const Crypto = () => {
  const [showSelectModal, setShowSelectModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [showCompleteModal, setShowCompleteModal] = useState(false)

  return <Box className={cryptoStyles.cryptoContainer}>
    <Typography className={cryptoStyles.title}>Crypto</Typography>
    <Box className={cx(cryptoStyles.coinsContainer, styles.mb7)}>
      <Box className={cryptoStyles.coinsRowContainer}>
        <Box className={cryptoStyles.coinItemContainer}>
          <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' className={styles.mb7} width={48} height={48} alt='Not Found' />
          <Typography className={cryptoStyles.coinName}>Bitcoin (BTC)</Typography>
          <Box className={cryptoStyles.priceContainer}>
            <Typography className={cryptoStyles.price}>$8,000</Typography>
            <Chip className={styles.apr} label='+7.45% APR' />
          </Box>
          <Button variant='contained' className={cryptoStyles.withdrawButton} onClick={() => setShowSelectModal(true)}>Withdraw Now</Button>
        </Box>
        <Box className={cryptoStyles.coinItemContainer}>
          <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' className={styles.mb7} width={48} height={48} alt='Not Found' />
          <Typography className={cryptoStyles.coinName}>Ethereum (ETH)</Typography>
          <Box className={cryptoStyles.priceContainer}>
            <Typography className={cryptoStyles.price}>$2,000</Typography>
            <Chip className={styles.apr} label='+7.45% APR' />
          </Box>
          <Button variant='contained' className={cryptoStyles.withdrawButton} onClick={() => setShowSelectModal(true)}>Withdraw Now</Button>
        </Box>
        <Box className={cryptoStyles.coinItemContainer}>
          <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' className={styles.mb7} width={48} height={48} alt='Not Found' />
          <Typography className={cryptoStyles.coinName}>Tether (USDT)</Typography>
          <Box className={cryptoStyles.priceContainer}>
            <Typography className={cryptoStyles.price}>$1</Typography>
            <Chip className={styles.apr} label='+7.45% APR' />
          </Box>
          <Button variant='contained' className={cryptoStyles.withdrawButton} onClick={() => setShowSelectModal(true)}>Withdraw Now</Button>
        </Box>
        <Box className={cryptoStyles.coinItemContainer}>
          <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' className={styles.mb7} width={48} height={48} alt='Not Found' />
          <Typography className={cryptoStyles.coinName}>BNB (BNB)</Typography>
          <Box className={cryptoStyles.priceContainer}>
            <Typography className={cryptoStyles.price}>$630</Typography>
            <Chip className={styles.apr} label='+7.45% APR' />
          </Box>
          <Button variant='contained' className={cryptoStyles.withdrawButton} onClick={() => setShowSelectModal(true)}>Withdraw Now</Button>
        </Box>
      </Box>
      <Box className={cryptoStyles.coinsRowContainer}>
        <Box className={cryptoStyles.coinItemContainer}>
          <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/52.png' className={styles.mb7} width={48} height={48} alt='Not Found' />
          <Typography className={cryptoStyles.coinName}>Ripple (XRP)</Typography>
          <Box className={cryptoStyles.priceContainer}>
            <Typography className={cryptoStyles.price}>$0.69</Typography>
            <Chip className={styles.apr} label='+7.45% APR' />
          </Box>
          <Button variant='contained' className={cryptoStyles.withdrawButton} onClick={() => setShowSelectModal(true)}>Withdraw Now</Button>
        </Box>
        <Box className={cryptoStyles.coinItemContainer}>
          <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1958.png' className={styles.mb7} width={48} height={48} alt='Not Found' />
          <Typography className={cryptoStyles.coinName}>Tron (TRX)</Typography>
          <Box className={cryptoStyles.priceContainer}>
            <Typography className={cryptoStyles.price}>$0.1801</Typography>
            <Chip className={styles.negApr} label='-7.45% APR' />
          </Box>
          <Button variant='contained' className={cryptoStyles.withdrawButton} onClick={() => setShowSelectModal(true)}>Withdraw Now</Button>
        </Box>
        <Box className={cryptoStyles.coinItemContainer}>
          <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1975.png' className={styles.mb7} width={48} height={48} alt='Not Found' />
          <Typography className={cryptoStyles.coinName}>Chainlink (LINK)</Typography>
          <Box className={cryptoStyles.priceContainer}>
            <Typography className={cryptoStyles.price}>$13.66</Typography>
            <Chip className={styles.negApr} label='-7.45% APR' />
          </Box>
          <Button variant='contained' className={cryptoStyles.withdrawButton} onClick={() => setShowSelectModal(true)}>Withdraw Now</Button>
        </Box>
        <Box className={cryptoStyles.coinItemContainer}>
          <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/2010.png' className={styles.mb7} width={48} height={48} alt='Not Found' />
          <Typography className={cryptoStyles.coinName}>Cardano (ADA)</Typography>
          <Box className={cryptoStyles.priceContainer}>
            <Typography className={cryptoStyles.price}>$0.5822</Typography>
            <Chip className={styles.negApr} label='-7.45% APR' />
          </Box>
          <Button variant='contained' className={cryptoStyles.withdrawButton} onClick={() => setShowSelectModal(true)}>Withdraw Now</Button>
        </Box>
      </Box>
    </Box>
    <Box>
      <CryptoChart />
    </Box>
    <SelectAmountModal open={showSelectModal} onClose={() => setShowSelectModal(false)} onSubmit={() => {
      setShowSelectModal(false)
      setShowPaymentModal(true)
    }} />
    <PaymentModal open={showPaymentModal} onClose={() => setShowPaymentModal(false)} onSubmit={() => {
      setShowPaymentModal(false)
      setShowConfirmModal(true)
    }} />
    <ConfirmationModal open={showConfirmModal} onClose={() => setShowConfirmModal(false)} onSubmit={() => {
      setShowConfirmModal(false)
      setShowCompleteModal(true)
    }} />
    <PaymentCompleteModal open={showCompleteModal} onClose={() => setShowCompleteModal(false)} />
  </Box>
}

export default Crypto