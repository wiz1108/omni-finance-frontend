import { jsx as _jsx } from "react/jsx-runtime";
import { MenuItem, Select } from '@mui/material';
const SearchSelect = ({ value, onChange, options, ...otherProps }) => _jsx(Select, { labelId: 'demo-simple-select-label', id: 'demo-simple-select', inputProps: { 'aria-label': 'Without label' }, variant: 'outlined', value: value, onChange: e => onChange(`${e.target.value || ''}`), sx: {
        '&.MuiOutlinedInput-notchedOutline': {
            borderColor: '#E1E2E3',
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#090914',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#090914',
        },
    }, ...otherProps, children: options.map(option => _jsx(MenuItem, { value: option.value, children: option.label }, option.value)) });
export default SearchSelect;
