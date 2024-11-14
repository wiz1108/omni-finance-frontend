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

const SearchSelect = ({ value, onChange, ...otherProps }: SearchSelectProps) => <Select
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
  <MenuItem value='all'>All</MenuItem>
  <MenuItem value='type1'>Type 1</MenuItem>
  <MenuItem value='type2'>Type 2</MenuItem>
</Select>

export default SearchSelect