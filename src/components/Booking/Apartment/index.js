import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { Box, InputAdornment, TextField, Typography } from '@mui/material';
import { ArrowBack, KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers-pro';
import SearchSelect from '@/components/Trading/TransactionHistory/SearchSelect';
import ApartmentItem from './ApartmentItem';
import apartmentStyles from './index.module.scss';
import bookingStyles from '../index.module.scss';
import styles from '@/styles/common.module.scss';
const Apartments = () => {
    const [location, setLocation] = useState('Cape Town');
    const [type, setType] = useState('type1');
    const [priceRange, setPriceRange] = useState('range1');
    const [apartmentClass, setApartmentClass] = useState('Economy');
    return _jsxs(Box, { className: apartmentStyles.container, children: [_jsxs(Box, { className: apartmentStyles.topContainer, children: [_jsxs(Box, { className: styles.container, children: [_jsxs(Link, { to: '/booking', className: apartmentStyles.backContainer, children: [_jsx(ArrowBack, { className: cx(styles.mr2, styles.fs20) }), _jsx(Typography, { className: apartmentStyles.backText, children: "Back" })] }), _jsx(Typography, { className: apartmentStyles.title, children: "Flight Apartment" })] }), _jsx(TextField, { placeholder: 'Search here', className: bookingStyles.searchBox, variant: 'outlined', slotProps: {
                            input: {
                                startAdornment: (_jsx(InputAdornment, { position: 'start', children: _jsx("img", { src: '/assets/icons/search.png', alt: 'Not Found' }) })),
                            },
                        }, sx: {
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                                backgroundColor: 'white'
                            },
                        } })] }), _jsxs(Box, { className: apartmentStyles.filterRow, children: [_jsxs(Box, { className: apartmentStyles.filterContainer, children: [_jsx(Typography, { children: "Location" }), _jsx(SearchSelect, { value: location, onChange: (value) => setLocation(value), className: apartmentStyles.filterSelect, options: [{ label: 'Cape Town', value: 'Cape Town' }, { label: 'Paris', value: 'Paris' }, { label: 'New York', value: 'New York' }] })] }), _jsxs(Box, { className: apartmentStyles.filterContainer, children: [_jsx(Typography, { children: "Arrival Airport" }), _jsx(SearchSelect, { value: type, onChange: (value) => setType(value), className: apartmentStyles.filterSelect, options: [{ label: 'Type 1', value: 'type1' }, { label: 'Type 2', value: 'type2' }, { label: 'Type 3', value: 'type3' }] })] }), _jsxs(Box, { className: apartmentStyles.filterContainer, children: [_jsx(Typography, { children: "Check In" }), _jsx(DatePicker, { format: 'll', className: apartmentStyles.filterDate })] }), _jsxs(Box, { className: apartmentStyles.filterContainer, children: [_jsx(Typography, { children: "Check Out" }), _jsx(DatePicker, { format: 'll', className: apartmentStyles.filterDate })] }), _jsxs(Box, { className: apartmentStyles.filterContainer, children: [_jsx(Typography, { children: "Price Range" }), _jsx(SearchSelect, { value: priceRange, onChange: (value) => setPriceRange(value), className: apartmentStyles.filterSelect, options: [{ label: '$200-$3000', value: 'range1' }, { label: '$3000-$10000', value: 'range2' }, { label: '$10000-', value: 'range3' }] })] }), _jsxs(Box, { className: apartmentStyles.filterContainer, children: [_jsx(Typography, { children: "Class" }), _jsx(SearchSelect, { value: apartmentClass, onChange: (value) => setApartmentClass(value), className: apartmentStyles.filterSelect, options: [{ label: 'Economy', value: 'Economy' }, { label: 'Class1', value: 'Class1' }, { label: 'Class2', value: 'Class2' }] })] })] }), _jsxs(Box, { className: apartmentStyles.listContainer, children: [_jsxs(Box, { className: apartmentStyles.listRow, children: [_jsx(ApartmentItem, {}), _jsx(ApartmentItem, {}), _jsx(ApartmentItem, {}), _jsx(ApartmentItem, {})] }), _jsxs(Box, { className: apartmentStyles.listRow, children: [_jsx(ApartmentItem, {}), _jsx(ApartmentItem, {}), _jsx(ApartmentItem, {}), _jsx(ApartmentItem, {})] }), _jsxs(Box, { className: apartmentStyles.listRow, children: [_jsx(ApartmentItem, {}), _jsx(ApartmentItem, {}), _jsx(ApartmentItem, {}), _jsx(ApartmentItem, {})] })] }), _jsxs(Box, { className: apartmentStyles.bottomContainer, children: [_jsx(Typography, { className: apartmentStyles.pages, children: "Show Page 1 of 4" }), _jsxs(Box, { className: apartmentStyles.paginationContainer, children: [_jsx(Box, { className: cx(apartmentStyles.pageButton, styles.mr5), children: _jsx(KeyboardArrowLeft, { sx: { fontSize: '20px' } }) }), _jsx(Box, { className: cx(apartmentStyles.pageButton, styles.mr2, apartmentStyles.activePage), children: _jsx(Typography, { className: apartmentStyles.pageLetter, children: "1" }) }), _jsx(Box, { className: cx(apartmentStyles.pageButton, styles.mr2), children: _jsx(Typography, { className: apartmentStyles.pageLetter, children: "2" }) }), _jsx(Box, { className: cx(apartmentStyles.pageButton, styles.mr2), children: _jsx(Typography, { className: apartmentStyles.pageLetter, children: "3" }) }), _jsx(Box, { className: cx(apartmentStyles.pageButton, styles.mr2), children: _jsx(Typography, { className: apartmentStyles.pageLetter, children: "4" }) }), "...", _jsx(Box, { className: cx(apartmentStyles.pageButton, styles.ml2), children: _jsx(KeyboardArrowRight, { sx: { fontSize: '20px' } }) })] })] })] });
};
export default Apartments;
