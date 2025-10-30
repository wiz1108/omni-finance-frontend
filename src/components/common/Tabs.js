import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from 'react';
import { Tabs, Tab, Box } from '@mui/material';
function CustomTabs({ labels, className, value, onChange, ...otherProps }) {
    const [currentTab, setCurrentTab] = useState(value);
    const handleChange = (event, newValue) => {
        setCurrentTab(newValue);
        if (!onChange) {
            return;
        }
        onChange(event);
    };
    return (_jsx(Box, { className: className, sx: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#EAF2FF',
            borderRadius: '24px',
            width: 'fit-content'
        }, ...otherProps, children: _jsx(Tabs, { value: currentTab, onChange: handleChange, sx: {
                minHeight: 'unset',
                '& .MuiTabs-flexContainer': {
                    gap: '4px', // Space between tabs
                },
                '& .Mui-selected': {
                    color: 'white !important', // Text color for selected tab
                },
            }, TabIndicatorProps: {
                style: {
                    display: 'none', // Hide the default indicator
                },
            }, children: labels?.map((label, index) => _jsx(Tab, { label: label, value: label, sx: {
                    textTransform: 'none',
                    fontWeight: 'bold',
                    borderRadius: '24px',
                    color: currentTab === index ? 'white' : '#2C73FF',
                    backgroundColor: currentTab === index ? '#2C73FF' : 'transparent',
                    padding: '15px 48px',
                    '&.Mui-selected': {
                        backgroundColor: '#2C73FF',
                        color: 'white', // White text for selected tab
                    },
                } }, label)) }) }));
}
export default CustomTabs;
