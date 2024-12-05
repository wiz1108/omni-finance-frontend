import { useState } from 'react';
import { Tabs, Tab, Box } from '@mui/material';

interface TabsProps extends React.HTMLAttributes<HTMLInputElement> {
  labels?: Array<string>;
  [key: string]: any;
}

function ContrastTabs({ labels, className, value, onChange, ...otherProps }: TabsProps) {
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
        borderRadius: '12px', // Round the container
        width: 'fit-content',
        height: '24px'
      }}
      {...otherProps}
    >
      <Tabs
        value={currentTab}
        onChange={handleChange}
        sx={{
          minHeight: 'unset',
          '& .MuiTabs-flexContainer': {
            gap: '2px', // Space between tabs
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
              minWidth: '56px',
              fontWeight: '400',
              fontSize: '12px',
              lineheight: '16px',
              borderRadius: '12px', // Rounded corners for individual tab
              color: currentTab === index ? 'white' : '#2C73FF',
              backgroundColor: currentTab === index ? '#2C73FF' : 'transparent', // Selected tab background color
              padding: '3px 13px',
              '&.Mui-selected': {
                backgroundColor: '#2C73FF', // Blue background for selected tab
                color: 'white', // White text for selected tab
              },
              minHeight: '24px'
            }}
          />)
        }
      </Tabs>
    </Box>
  );
}

export default ContrastTabs;
