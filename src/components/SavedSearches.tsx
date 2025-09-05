'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Chip,
  Stack,
  Typography,
} from '@mui/material';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';
import { TSearchFilters } from '@/lib/schema';
import { 
  getSavedSearches, 
  deleteSavedSearch, 
  getRecentSearches,
  deleteRecentSearch
} from '@/lib/savedSearches';

interface SavedSearchesProps {
  currentFilters: TSearchFilters;
  onLoadSearch: (filters: TSearchFilters) => void;
  onRecentSearch: (query: string) => void;
}

export default function SavedSearches({ 
  currentFilters, 
  onLoadSearch, 
  onRecentSearch 
}: SavedSearchesProps) {
  const [savedSearches, setSavedSearches] = useState<any[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load searches only on client side to avoid hydration mismatch
  useEffect(() => {
    setSavedSearches(getSavedSearches());
    setRecentSearches(getRecentSearches());
  }, []);

  // Don't automatically add searches - only when explicitly executed


  const handleDeleteSearch = (id: string) => {
    deleteSavedSearch(id);
    setSavedSearches(getSavedSearches());
  };

  const handleDeleteRecentSearch = (query: string) => {
    deleteRecentSearch(query);
    setRecentSearches(getRecentSearches());
  };

  const handleLoadSearch = (filters: TSearchFilters) => {
    onLoadSearch(filters);
  };

  return (
    <Box>
      {/* Recent searches */}
      {recentSearches.length > 0 && (
        <Box sx={{ mb: 2 }}>
          <Typography 
            variant="subtitle2" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.8)', 
              mb: 2,
              textAlign: 'left',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            Recent Searches
          </Typography>
          <Box 
            sx={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: 1,
              alignItems: 'flex-start'
            }}
          >
            {recentSearches.map((query, index) => {
              // Truncate long queries for display
              const displayQuery = query.length > 30 ? `${query.substring(0, 30)}...` : query;
              
              return (
                <Chip
                  key={index}
                  label={displayQuery}
                  variant="outlined"
                  size="small"
                  onClick={() => onRecentSearch(query)}
                  onDelete={() => handleDeleteRecentSearch(query)}
                  deleteIcon={<CloseIcon />}
                  title={query} // Show full query on hover
                  sx={{ 
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    color: '#ffffff',
                    maxWidth: '250px', // Prevent chips from getting too wide
                    '&:hover': {
                      backgroundColor: 'rgba(159, 200, 44, 0.1)',
                      borderColor: '#9fc82c',
                    },
                    '& .MuiChip-deleteIcon': {
                      color: 'rgba(255, 255, 255, 0.7) !important',
                      fontSize: '18px !important',
                      '&:hover': {
                        color: '#9fc82c !important',
                        backgroundColor: 'rgba(159, 200, 44, 0.2) !important'
                      }
                    }
                  }}
                />
              );
            })}
          </Box>
        </Box>
      )}

      {/* Saved searches */}
      {savedSearches.length > 0 && (
        <Box sx={{ mb: 2 }}>
          <Typography 
            variant="subtitle2" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.8)', 
              mb: 2,
              textAlign: 'left',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            Saved Searches
          </Typography>
          <Box 
            sx={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: 1,
              alignItems: 'flex-start'
            }}
          >
            {savedSearches.slice(0, 3).map((search) => {
              // Truncate long saved search names for display
              const displayName = search.name.length > 25 ? `${search.name.substring(0, 25)}...` : search.name;
              
              return (
                <Chip
                  key={search.id}
                  label={displayName}
                  icon={<BookmarkIcon sx={{ color: 'rgba(255, 255, 255, 0.7)' }} />}
                  variant="outlined"
                  size="small"
                  onClick={() => handleLoadSearch(search.params)}
                  onDelete={() => handleDeleteSearch(search.id)}
                  deleteIcon={<DeleteIcon sx={{ color: 'rgba(255, 255, 255, 0.7)' }} />}
                  title={search.name} // Show full name on hover
                  sx={{ 
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    color: '#ffffff',
                    maxWidth: '250px', // Prevent chips from getting too wide
                    '& .MuiChip-icon': {
                      color: 'rgba(255, 255, 255, 0.7)',
                    },
                    '&:hover': {
                      backgroundColor: 'rgba(159, 200, 44, 0.1)',
                      borderColor: '#9fc82c',
                      '& .MuiChip-icon': {
                        color: '#9fc82c',
                      },
                    }
                  }}
                />
              );
            })}
          </Box>
        </Box>
      )}

    </Box>
  );
}

