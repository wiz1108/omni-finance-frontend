import dashboardStyles from '@/components/Dashboard/index.module.scss'
import styles from '@/styles/common.module.scss'

interface CheckBoxProps extends React.HTMLAttributes<HTMLInputElement> {
  checked?: boolean;
  label: string;
  image: string;
  price: string;
  [key: string]: any;
}

const CoinCheckBox = ({ checked, label, image, price }: CheckBoxProps) => {
  return <div className={dashboardStyles.coinCheckBoxContainer}>
    <div className={dashboardStyles.coinCheckBoxName}>
      <img src={checked ? '/assets/icons/checked.png' : '/assets/icons/unchecked.png'} alt='Not Found' className={styles.mr6} />
      <img src={image} alt='Not Found' className={styles.mr4} width={36} height={36} />
      {label}
    </div>
    {price}
  </div>
}

export default CoinCheckBox