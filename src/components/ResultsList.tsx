'use client';

import React from 'react';
import { 
  Grid, 
  Typography, 
  Pagination, 
  Stack, 
  Box,
  Alert
} from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { TSearchFilters, UnifiedSearchResponse } from '@/lib/schema';
import ResultCard from './ResultCard';
import LoadingSkeleton from './LoadingSkeleton';
import EmptyState from './EmptyState';

interface ResultsListProps {
  filters: TSearchFilters;
  onPageChange: (page: number) => void;
}

async function fetchSearchResults(filters: TSearchFilters): Promise<UnifiedSearchResponse> {
  const params = new URLSearchParams();
  
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, String(value));
    }
  });

  const response = await fetch(`/api/search?${params}`);
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Search failed');
  }

  return response.json();
}

export default function ResultsList({ filters, onPageChange }: ResultsListProps) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['search', filters],
    queryFn: () => fetchSearchResults(filters),
    enabled: !!filters.q,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });

  const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
    onPageChange(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!filters.q) {
    return (
      <EmptyState 
        title="Start your search"
        description="Enter a search term to find trading cards"
      />
    );
  }

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <Alert 
        severity="error" 
        action={
          <button onClick={() => refetch()}>
            Retry
          </button>
        }
        sx={{ my: 2 }}
      >
        {error instanceof Error ? error.message : 'An error occurred while searching'}
      </Alert>
    );
  }

  if (!data || data.items.length === 0) {
    return (
      <EmptyState 
        title="No results found"
        description="Try adjusting your search terms or filters"
      />
    );
  }

  const totalPages = Math.ceil(data.total / data.pageSize);

  return (
    <Stack spacing={3}>
      {/* Results summary */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
          {data.total.toLocaleString()} results found
          {filters.mode === 'sold' && ' (sold listings)'}
        </Typography>
        
        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
          Page {data.page} of {totalPages}
        </Typography>
      </Box>

      {/* Results grid */}
      <Grid container spacing={3}>
        {data.items.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
            <ResultCard item={item} />
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={data.page}
            onChange={handlePageChange}
            size="large"
            showFirstButton
            showLastButton
            sx={{
              '& .MuiPaginationItem-root': {
                color: '#ffffff',
                '&.Mui-selected': {
                  backgroundColor: '#9fc82c',
                  color: '#000000',
                },
                '&:hover': {
                  backgroundColor: 'rgba(159, 200, 44, 0.1)',
                },
              },
            }}
          />
        </Box>
      )}
    </Stack>
  );
}

