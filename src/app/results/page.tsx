'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  Container, 
  Box, 
  Typography, 
  Stack, 
  Paper,
  AppBar,
  Toolbar,
  IconButton,
  Breadcrumbs,
  Link
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SearchBar from '@/components/SearchBar';
import FiltersBar from '@/components/FiltersBar';
import TabsToggle from '@/components/TabsToggle';
import ResultsList from '@/components/ResultsList';
import { TSearchFilters, SearchFilters } from '@/lib/schema';

function ResultsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<TSearchFilters>({
    q: '',
    mode: 'active',
    marketplace: 'ebay',
    auctionType: 'all',
    page: 1,
    pageSize: 50,
  });

  // Parse URL parameters on mount and when they change
  useEffect(() => {
    const params = Object.fromEntries(searchParams.entries());
    
    const parsed = SearchFilters.safeParse({
      ...params,
      minPrice: params.minPrice ? Number(params.minPrice) : undefined,
      maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
      page: params.page ? Number(params.page) : 1,
      pageSize: params.pageSize ? Number(params.pageSize) : 50,
      bestOfferOnly: params.bestOfferOnly === 'true',
      includeShipping: params.includeShipping === 'true',
    });

    if (parsed.success) {
      setFilters(parsed.data);
    }
  }, [searchParams]);

  // Update URL when filters change
  const updateURL = useCallback((newFilters: Partial<TSearchFilters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    const params = new URLSearchParams();
    
    Object.entries(updatedFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.set(key, String(value));
      }
    });

    router.push(`/results?${params.toString()}`, { scroll: false });
  }, [filters, router]);

  const handleSearchChange = (query: string) => {
    updateURL({ q: query, page: 1 });
  };

  const handleSearch = () => {
    updateURL({ page: 1 });
  };

  const handleFiltersChange = (newFilters: Partial<TSearchFilters>) => {
    updateURL({ ...newFilters, page: 1 });
  };

  const handleModeChange = (mode: 'active' | 'sold') => {
    updateURL({ mode, page: 1 });
  };

  const handlePageChange = (page: number) => {
    updateURL({ page });
  };

  const handleBackToHome = () => {
    router.push('/');
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      backgroundColor: '#000000',
      color: '#ffffff'
    }}>
      {/* Header */}
      <AppBar position="sticky" elevation={1} sx={{ bgcolor: '#000000', color: 'text.primary', borderBottom: '1px solid rgba(159, 200, 44, 0.2)' }}>
        <Toolbar>
          <IconButton onClick={handleBackToHome} sx={{ mr: 2 }}>
            <ArrowBackIcon />
          </IconButton>
          
          <Box sx={{ flexGrow: 1, maxWidth: 600 }}>
            <SearchBar
              value={filters.q}
              onChange={handleSearchChange}
              onSearch={handleSearch}
              placeholder="Search for cards..."
            />
          </Box>
          
          <IconButton onClick={handleBackToHome} sx={{ ml: 2 }}>
            <HomeIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Stack spacing={3}>
          {/* Breadcrumbs */}
          <Breadcrumbs sx={{ color: '#ffffff' }}>
            <Link 
              underline="hover" 
              color="#ffffff" 
              onClick={handleBackToHome}
              sx={{ cursor: 'pointer', color: '#ffffff', '&:hover': { color: '#9fc82c' } }}
            >
              <HomeIcon sx={{ mr: 0.5, color: '#9fc82c' }} fontSize="inherit" />
              Home
            </Link>
            <Typography color="#ffffff">
              Search Results
            </Typography>
          </Breadcrumbs>

          {/* Search Summary */}
          {filters.q && (
            <Box>
              <Typography variant="h4" gutterBottom sx={{ color: '#ffffff' }}>
                Results for &ldquo;{filters.q}&rdquo;
              </Typography>
              <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                {filters.mode === 'sold' ? 'Sold listings' : 'Active listings'} on {filters.marketplace.toUpperCase()}
              </Typography>
            </Box>
          )}

          {/* Filters */}
          <Paper elevation={1} sx={{ position: 'sticky', top: 80, zIndex: 10, borderRadius: 2 }}>
            <Box sx={{ p: 2 }}>
              <Stack spacing={2}>
                <TabsToggle
                  value={filters.mode}
                  onChange={handleModeChange}
                />
                
                <FiltersBar
                  filters={filters}
                  onChange={handleFiltersChange}
                />
              </Stack>
            </Box>
          </Paper>

          {/* Results */}
          <ResultsList
            filters={filters}
            onPageChange={handlePageChange}
          />
        </Stack>
      </Container>
    </Box>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResultsPageContent />
    </Suspense>
  );
}

