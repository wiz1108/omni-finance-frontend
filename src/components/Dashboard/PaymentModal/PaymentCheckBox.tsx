import { Box, Badge, Typography } from '@mui/material'
import cx from 'classnames'

import paymentStyles from './index.module.scss'
import styles from '../../../styles/common.module.scss'

interface CheckBoxProps extends React.HTMLAttributes<HTMLInputElement> {
  checked?: boolean;
  name: string;
  image: string;
  price: string;
  [key: string]: any;
}

const PaymentCheckBox = ({ checked, name, image, price, className, ...otherProps }: CheckBoxProps) => {
  return <div className={paymentStyles.paymentCheckBoxContainer}>
    <div className={cx(styles.container, styles.alignItemsCenter)}>
      <img src={checked ? '/assets/icons/checked.png' : '/assets/icons/unchecked.png'} alt="Not Found" className={styles.mr6} width={24} height={24} />
      <img src={image} alt='Not Found' className={styles.mr5} />
      <Box className={paymentStyles.labelContainer}>
        <Typography className={paymentStyles.paymentName}>{name}</Typography>
        <Typography className={paymentStyles.expireDate}>Exp. date 06/24</Typography>
      </Box>
    </div>
    <Badge className={paymentStyles.defaultPayment}>Default</Badge>
  </div>
}

export default PaymentCheckBox