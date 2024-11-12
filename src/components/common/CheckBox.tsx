import { useState } from 'react';
import cx from 'classnames'

import styles from '../../styles/common.module.scss'

interface CheckBoxProps extends React.HTMLAttributes<HTMLInputElement> {
  checked?: boolean;
  label: string;
  [key: string]: any;
}

const CheckBox = ({ checked, label, className, ...otherProps }: CheckBoxProps) => {
  const [on, setOn] = useState(checked)
  const onClick = () => {
    setOn(!on)
  }
  return <div className={cx(styles.checkBoxLayout, className)} onClick={() => onClick()} {...otherProps}>
    <img src={on ? '/assets/icons/checked.png' : '/assets/icons/unchecked.png'} alt="Not Found" />
    {label}
  </div>
}

export default CheckBox