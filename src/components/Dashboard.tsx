import { Box, Typography, Chip } from '@mui/material'
import cx from 'classnames'
import { Line } from "react-chartjs-2";

import styles from '../styles/common.module.scss'
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
} from "chart.js";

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
    <Box className={cx(styles.mb10, styles.bgWhite)} sx={{ padding: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: 2 }}>
        Crypto chart
      </Typography>
      <Line data={data} options={options} />
    </Box>
  );
};

const Dashboard = () => <Box className={cx(styles.dashboardContainer, styles.mb7)}>
  <Box className={styles.mb7}>
    <Typography variant='pageHeader' className={styles.mb7}>Portfolio Overview</Typography>
  </Box>
  <Box className={cx(styles.assetInfo, styles.mb10)}>
    <Box className={cx(styles.totalCryptoValue, styles.flexGrow2)}>
      <Box className={cx(styles.justifyContentBetween, styles.alignItemsCenter)}>
        <Typography variant='totalCryptoValue'>Total Crypto Value</Typography>
        <Chip variant='apr' label="+7.45% APR" />
      </Box>
      <Box className={cx(styles.justifyContentBetween, styles.alignItemsCenter)}>
        <Typography variant='totalValueNumber'>$10,500</Typography>
        <Box className={styles.coinList}>
          <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' width={56} height={56} alt='Not Found' />
          <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' width={56} height={56} alt='Not Found' />
          <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' width={56} height={56} alt='Not Found' />
          <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' width={56} height={56} alt='Not Found' />
        </Box>
      </Box>
    </Box>
    <Box className={cx(styles.totalCryptoValue, styles.flexGrow1)}>
      <img className={styles.mb6} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' width={56} height={56} alt='Not Found' />
      <Typography variant='weekCoinName' className={styles.mb2}>Bitcoin (BTC)</Typography>
      <Box className={cx(styles.justifyContentBetween, styles.alignItemsCenter)}>
        <Typography variant='coinPrice'>$8,000</Typography>
        <Chip variant='apr' label="+7.45% APR" />
      </Box>
    </Box>
    <Box className={cx(styles.totalCryptoValue, styles.flexGrow1)}>
      <img className={styles.mb6} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' width={56} height={56} alt='Not Found' />
      <Typography variant='weekCoinName' className={styles.mb2}>Ethereum (ETH)</Typography>
      <Box className={cx(styles.justifyContentBetween, styles.alignItemsCenter)}>
        <Typography variant='coinPrice'>$2,000</Typography>
        <Chip variant='apr' label="+7.45% APR" />
      </Box>
    </Box>
    <Box className={cx(styles.totalCryptoValue, styles.flexGrow1)}>
      <Box className={styles.coinList}>
        <img src='https://s2.coinmarketcap.com/static/img/coins/64x64/1.png' width={56} height={56} alt='Not Found' />
        <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png' width={56} height={56} alt='Not Found' />
        <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/825.png' width={56} height={56} alt='Not Found' />
        <img className={styles.mlm3} src='https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png' width={56} height={56} alt='Not Found' />
      </Box>
      <Typography variant='weekCoinName' className={styles.mb2}>Other Altcoins</Typography>
      <Typography variant='coinPrice'>$500</Typography>
    </Box>
  </Box>
  <CryptoChart />
  <Box className={styles.mb7}>
    <Typography variant='pageHeader' className={styles.mb7}>Key Sections</Typography>
  </Box>
  <Box className={styles.keySectionsContainer}>
    <Box className={styles.keySection}>
      <Box className={styles.innerSection}>
        <img className={styles.mb6} src='/assets/images/chart.png' alt='Not Found' width={80} height={80} />
        <Typography variant='keySectionTitle' className={styles.mb3}>Trading</Typography>
        <Typography variant='keySectionDescription' className={styles.mb7}>Buy, sell, or exchange assets with ease</Typography>
      </Box>
      <Typography variant='keySectionAction'>Start Trading</Typography>
    </Box>
    <Box className={styles.keySection}>
      <img className={styles.mb6} src='/assets/images/dollar.png' alt='Not Found' width={80} height={80} />
      <Typography variant='keySectionTitle' className={styles.mb3}>Withdraw Funds</Typography>
      <Typography variant='keySectionDescription' className={styles.mb7}>Easily transfer your funds to your bank account or wallet</Typography>
      <Typography variant='keySectionAction'>Withdraw Now</Typography>
    </Box>
    <Box className={styles.keySection}>
      <img className={styles.mb6} src='/assets/images/wallet.png' alt='Not Found' width={80} height={80} />
      <Typography variant='keySectionTitle' className={styles.mb3}>Payments</Typography>
      <Typography variant='keySectionDescription' className={styles.mb7}>Pay bills, transfer money, or make purchases</Typography>
      <Typography variant='keySectionAction'>Make a Payment</Typography>
    </Box>
    <Box className={styles.keySection}>
      <img className={styles.mb6} src='/assets/images/calendar.png' alt='Not Found' width={80} height={80} />
      <Typography variant='keySectionTitle' className={styles.mb3}>Book a Service</Typography>
      <Typography variant='keySectionDescription' className={styles.mb7}>Schedule flights, hotels, and other services quickly</Typography>
      <Typography variant='keySectionAction'>Book Now</Typography>
    </Box>
  </Box>
</Box>

export default Dashboard