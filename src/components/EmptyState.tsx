'use client';

import { Box, Typography, Stack } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export default function EmptyState({ 
  title, 
  description, 
  icon = <SearchOffIcon sx={{ fontSize: 64, color: 'rgba(255, 255, 255, 0.4)' }} />
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        textAlign: 'center',
      }}
    >
      <Stack spacing={2} alignItems="center" maxWidth={400}>
        {icon}
        
        <Typography variant="h5" sx={{ color: 'rgba(255, 255, 255, 0.8)' }} fontWeight={600}>
          {title}
        </Typography>
        
        <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
          {description}
        </Typography>
      </Stack>
    </Box>
  );
}

