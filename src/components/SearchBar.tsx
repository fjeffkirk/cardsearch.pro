'use client';

import React from 'react';
import { 
  TextField, 
  IconButton, 
  InputAdornment, 
  Box,
  Paper 
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  placeholder?: string;
  disabled?: boolean;
}

export default function SearchBar({ 
  value, 
  onChange, 
  onSearch, 
  placeholder = "Search trading cards...",
  disabled = false 
}: SearchBarProps) {
  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Paper elevation={3} sx={{ borderRadius: 4, bgcolor: '#1a1a1e' }}>
        <TextField
          fullWidth
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 4,
              fontSize: '1.1rem',
              backgroundColor: '#1a1a1e',
              color: '#ffffff',
              transition: 'all 0.2s ease-in-out',
              '& input': {
                color: '#ffffff',
              },
              '& input::placeholder': {
                color: 'rgba(255, 255, 255, 0.5)',
                opacity: 1,
              },
              '& fieldset': {
                border: 'none',
              },
              '&:hover fieldset': {
                border: '1px solid',
                borderColor: 'rgba(159, 200, 44, 0.6)',
              },
              '&.Mui-focused fieldset': {
                border: '2px solid',
                borderColor: '#9fc82c',
              },
            },
            '& .MuiInputBase-input': {
              py: 2.3, // Increased height by 15% (2 * 1.15 = 2.3)
              px: 3,
              color: '#ffffff',
            },
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={onSearch}
                  disabled={disabled || !value.trim()}
                  size="large"
                  sx={{
                    bgcolor: '#9fc82c',
                    color: '#000000',
                    mr: 1,
                    '&:hover': {
                      bgcolor: '#7ba020',
                    },
                    '&.Mui-disabled': {
                      bgcolor: 'grey.700',
                      color: 'grey.400',
                    },
                  }}
                >
                  <SearchIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Paper>
    </Box>
  );
}

