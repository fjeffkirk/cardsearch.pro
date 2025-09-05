'use client';

import { Tabs, Tab, Box } from '@mui/material';

interface TabsToggleProps {
  value: 'active' | 'sold';
  onChange: (value: 'active' | 'sold') => void;
}

export default function TabsToggle({ value, onChange }: TabsToggleProps) {
  const handleChange = (event: React.SyntheticEvent, newValue: 'active' | 'sold') => {
    onChange(newValue);
  };

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'rgba(159, 200, 44, 0.3)', mb: 2 }}>
      <Tabs 
        value={value} 
        onChange={handleChange}
        variant="fullWidth"
        sx={{
          '& .MuiTab-root': {
            textTransform: 'none',
            fontSize: '1rem',
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.7)',
            '&.Mui-selected': {
              color: '#9fc82c'
            },
            '&:hover': {
              color: '#9fc82c'
            }
          },
          '& .MuiTabs-indicator': {
            backgroundColor: '#9fc82c'
          },
          '& .MuiTabs-flexContainer': {
            backgroundColor: 'transparent'
          }
        }}
      >
        <Tab 
          label="Active Listings" 
          value="active"
        />
        <Tab 
          label="Sold Listings" 
          value="sold"
        />
      </Tabs>
    </Box>
  );
}
