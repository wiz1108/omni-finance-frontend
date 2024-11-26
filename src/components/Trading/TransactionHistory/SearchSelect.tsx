import { MenuItem, Select } from "@mui/material"

interface SearchOption {
  label: string;
  value: string;
}

interface SearchSelectProps {
  value: string;
  onChange: (val: string) => void;
  options: Array<SearchOption>;
  [key: string]: any;
}

const SearchSelect = ({ value, onChange, options, ...otherProps }: SearchSelectProps) => <Select
  labelId="demo-simple-select-label"
  id="demo-simple-select"
  inputProps={{ 'aria-label': 'Without label' }}
  variant='outlined'
  value={value}
  onChange={e => onChange(`${e.target.value || ''}`)}
  sx={{
    '&.MuiOutlinedInput-notchedOutline': {
      borderColor: '#E1E2E3',
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#090914',
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#090914',
    },
  }}
  {...otherProps}
>
  {
    options.map(option => <MenuItem value={option.value} key={option.value}>{option.label}</MenuItem>)
  }
</Select>

export default SearchSelect