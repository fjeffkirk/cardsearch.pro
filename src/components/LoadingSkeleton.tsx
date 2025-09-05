'use client';

import { Grid, Card, Skeleton, Stack, Box } from '@mui/material';

export default function LoadingSkeleton() {
  return (
    <Stack spacing={3}>
      {/* Results summary skeleton */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Skeleton variant="text" width={200} height={24} />
        <Skeleton variant="text" width={100} height={20} />
      </Box>

      {/* Results grid skeleton */}
      <Grid container spacing={3}>
        {Array.from({ length: 6 }).map((_, index) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={index}>
            <Card sx={{ p: 2, height: 280 }}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ height: '100%' }}>
                {/* Image skeleton */}
                <Skeleton
                  variant="rectangular"
                  sx={{ 
                    borderRadius: 2, 
                    flexShrink: 0,
                    width: { xs: '100%', sm: 200 },
                    height: { xs: 120, sm: 160 }
                  }}
                />

                {/* Content skeleton */}
                <Stack spacing={1} sx={{ flex: 1, width: '100%' }}>
                  {/* Title */}
                  <Skeleton variant="text" width="90%" height={24} />
                  <Skeleton variant="text" width="70%" height={24} />

                  {/* Tags */}
                  <Stack direction="row" spacing={1}>
                    <Skeleton variant="rounded" width={60} height={24} />
                    <Skeleton variant="rounded" width={80} height={24} />
                  </Stack>

                  {/* Price */}
                  <Skeleton variant="text" width={100} height={32} />
                  <Skeleton variant="text" width={120} height={20} />

                  {/* Seller info */}
                  <Box sx={{ mt: 'auto' }}>
                    <Skeleton variant="text" width={150} height={16} />
                    <Skeleton variant="text" width={120} height={14} />
                  </Box>
                </Stack>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Pagination skeleton */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <Skeleton variant="rounded" width={300} height={40} />
      </Box>
    </Stack>
  );
}

