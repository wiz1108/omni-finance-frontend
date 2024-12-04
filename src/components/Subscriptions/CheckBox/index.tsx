import { Box, Typography } from "@mui/material";

import checkBoxStyles from './index.module.scss'

interface CheckBoxProps {
  label: string;
  checked?: boolean;
}

const CheckBox = ({ label, checked }: CheckBoxProps) => <Box className={checkBoxStyles.container}>
  <img src={checked ? '/assets/icons/tick-square.png' : '/assets/icons/no-tick-square.png'} alt='Not Found' />
  <Typography className={checkBoxStyles.label}>{label}</Typography>
</Box>

export default CheckBox