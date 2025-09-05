'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  Container, 
  Box, 
  Typography, 
  Stack, 
  Paper
} from '@mui/material';
import SearchBar from '@/components/SearchBar';
import SavedSearches from '@/components/SavedSearches';
import { TSearchFilters } from '@/lib/schema';
import { addRecentSearch } from '@/lib/savedSearches';
import { getCardImages, generateCardPositions, fallbackCardImages } from '@/lib/cardImages';

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    // Add to recent searches when actually executing search
    addRecentSearch(searchQuery.trim());

    const searchParams = new URLSearchParams();
    searchParams.append('q', searchQuery);
    searchParams.append('mode', 'active');
    searchParams.append('marketplace', 'ebay');
    searchParams.append('auctionType', 'all');

    router.push(`/results?${searchParams.toString()}`);
  };

  const handleLoadSearch = (loadedFilters: TSearchFilters) => {
    setSearchQuery(loadedFilters.q);
    
    const searchParams = new URLSearchParams();
    Object.entries(loadedFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(key, String(value));
      }
    });

    router.push(`/results?${searchParams.toString()}`);
  };

  const handleRecentSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Get card images from local folder or fallback to online images
  const cardImages = getCardImages();
  const [cardPositions, setCardPositions] = useState<Array<{top: string, left: string, rotation: number, scale: number}>>([]);

  // Generate positions only on client side to avoid hydration mismatch
  useEffect(() => {
    setCardPositions(generateCardPositions(cardImages.length));
  }, [cardImages.length]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#000000',
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: '15vh', md: '20vh' },
        px: 2,
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* Hero Section - Centered */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
          <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
            <Box
              component="img"
              src="/logo.png"
              alt="CardSearch.pro"
              sx={{
                maxWidth: '300px',
                maxHeight: '100px',
                width: 'auto',
                height: 'auto',
                display: 'block',
              }}
            />
          </Box>
          
          <Typography 
            variant="h6" 
            sx={{ 
              fontSize: { xs: '1rem', md: '1.1rem' },
              color: 'rgba(255, 255, 255, 0.8)',
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            Search and compare trading card prices
          </Typography>
        </Box>

        {/* Search Section - 35% wider and centered */}
        <Box 
          sx={{ 
            display: 'flex',
            justifyContent: 'center',
            mb: 4,
          }}
        >
          <Box sx={{ width: '100%', maxWidth: { xs: '95%', sm: '85%', md: '810px' } }}>
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={handleSearch}
              placeholder="Search for cards... ('Mike Trout 2023 Topps Chrome') or paste an Ebay link"
            />
          </Box>
        </Box>

        {/* Saved Searches - Left aligned to search bar */}
        <Box 
          sx={{ 
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Box sx={{ width: '100%', maxWidth: { xs: '95%', sm: '85%', md: '810px' } }}>
            <SavedSearches
              currentFilters={{ q: searchQuery, mode: 'active', marketplace: 'ebay', auctionType: 'all', page: 1, pageSize: 50 } as TSearchFilters}
              onLoadSearch={handleLoadSearch}
              onRecentSearch={handleRecentSearch}
            />
          </Box>
        </Box>

      </Container>

      {/* Individual Card Background Elements */}
      {cardPositions.length > 0 && cardImages.map((src, index) => {
        const position = cardPositions[index];
        return (
          <Box
            key={`card-${index}`}
            sx={{
              position: 'absolute',
              top: position.top,
              left: position.left,
              width: { xs: '96px', md: '120px' },
              height: { xs: '134px', md: '168px' },
              transform: `rotate(${position.rotation}deg) scale(${position.scale})`,
              pointerEvents: 'none',
              zIndex: 0,
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: `rotate(${position.rotation}deg) scale(${position.scale * 1.1})`,
                '& .card-overlay': {
                  backgroundColor: 'rgba(0, 0, 0, 0)', // Remove overlay on hover
                },
                '& img': {
                  filter: 'grayscale(0%) brightness(1)',
                },
              },
            }}
          >
            <Box
              component="img"
              src={src}
              alt={`Trading card ${index + 1}`}
              onError={(e) => {
                // Fallback to online image if local image fails to load
                const fallbackIndex = index % fallbackCardImages.length;
                (e.target as HTMLImageElement).src = fallbackCardImages[fallbackIndex];
              }}
              sx={{
                width: '100%',
                height: '100%',
                borderRadius: 0,
                objectFit: 'contain',
                filter: 'grayscale(0%) brightness(100%)',
                transition: 'filter 0.3s ease',
              }}
              loading="lazy"
            />
            <Box
              className="card-overlay"
              sx={{
                position: 'absolute',
                top: '-5px',
                left: '-5px',
                right: '-5px',
                bottom: '-5px',
                backgroundColor: 'rgba(0, 0, 0, 0.9)', // 90% black overlay
                pointerEvents: 'none',
                transition: 'background-color 0.3s ease',
                borderRadius: 0,
              }}
            />
          </Box>
        );
      })}

      {/* Overlay to ensure content readability */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0.8) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
    </Box>
  );
}
