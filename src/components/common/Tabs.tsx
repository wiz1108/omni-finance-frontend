import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

interface TabsProps extends React.HTMLAttributes<HTMLInputElement> {
  labels?: Array<string>;
  [key: string]: any;
}

function CustomTabs({ labels, className, value, onChange, ...otherProps }: TabsProps) {
  const [currentTab, setCurrentTab] = useState(value);

  const handleChange = (event: any, newValue: string) => {
    setCurrentTab(newValue);
    if (!onChange) {
      return
    }
    onChange(event)
  };

  return (
    <Box
      className={className}
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#EAF2FF', // Light background color for unselected area
        borderRadius: '24px', // Round the container
        width: 'fit-content'
      }}
      {...otherProps}
    >
      <Tabs
        value={currentTab}
        onChange={handleChange}
        sx={{
          minHeight: 'unset',
          '& .MuiTabs-flexContainer': {
            gap: '4px', // Space between tabs
          },
          '& .Mui-selected': {
            color: 'white !important', // Text color for selected tab
          },
        }}
        TabIndicatorProps={{
          style: {
            display: 'none', // Hide the default indicator
          },
        }}
      >
        {
          labels?.map((label, index) => <Tab
            label={label}
            value={label}
            key={label}
            sx={{
              textTransform: 'none', // Remove uppercase transformation
              fontWeight: 'bold',
              borderRadius: '24px', // Rounded corners for individual tab
              color: currentTab === index ? 'white' : '#2C73FF',
              backgroundColor: currentTab === index ? '#2C73FF' : 'transparent', // Selected tab background color
              padding: '15px 48px',
              '&.Mui-selected': {
                backgroundColor: '#2C73FF', // Blue background for selected tab
                color: 'white', // White text for selected tab
              },
            }}
          />)
        }
      </Tabs>
    </Box>
  );
}

export default CustomTabs;
