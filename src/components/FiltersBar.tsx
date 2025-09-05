'use client';

import { 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  TextField, 
  Stack,
  Paper,
  Typography,
  Switch,
  FormControlLabel,
  Collapse,
  IconButton,
  Autocomplete
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { useState } from 'react';
import { TSearchFilters } from '@/lib/schema';

interface FiltersBarProps {
  filters: Partial<TSearchFilters>;
  onChange: (filters: Partial<TSearchFilters>) => void;
}

const SPORTS_OPTIONS = ['Baseball', 'Basketball', 'Football', 'Hockey', 'Soccer', 'Tennis'];
const GRADERS_OPTIONS = ['PSA', 'BGS', 'SGC', 'CGC', 'HGA', 'GMA'];
const BRANDS_OPTIONS = ['Topps', 'Panini', 'Upper Deck', 'Bowman', 'Donruss', 'Leaf', 'Fleer'];

export default function FiltersBar({ filters, onChange }: FiltersBarProps) {
  const [expanded, setExpanded] = useState(false);

  const handleFilterChange = (key: keyof TSearchFilters, value: string | number | boolean | undefined) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <Paper elevation={1} sx={{ p: 2, mb: 2, borderRadius: 3 }}>
      <Stack spacing={2}>
        {/* Primary Filters - Always Visible */}
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Marketplace</InputLabel>
            <Select
              value={filters.marketplace || 'ebay'}
              onChange={(e) => handleFilterChange('marketplace', e.target.value)}
              label="Marketplace"
            >
              <MenuItem value="ebay">eBay</MenuItem>
              <MenuItem value="all" disabled>All (Coming Soon)</MenuItem>
            </Select>
          </FormControl>

          <TextField
            size="small"
            label="Min Price"
            type="number"
            value={filters.minPrice || ''}
            onChange={(e) => handleFilterChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
            sx={{ width: 120 }}
          />

          <TextField
            size="small"
            label="Max Price"
            type="number"
            value={filters.maxPrice || ''}
            onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
            sx={{ width: 120 }}
          />

          <FormControl size="small" sx={{ minWidth: 140 }}>
            <InputLabel>Type</InputLabel>
            <Select
              value={filters.auctionType || 'all'}
              onChange={(e) => handleFilterChange('auctionType', e.target.value)}
              label="Type"
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="auction">Auction</MenuItem>
              <MenuItem value="bin">Buy It Now</MenuItem>
            </Select>
          </FormControl>

          <FormControlLabel
            control={
              <Switch
                checked={filters.bestOfferOnly || false}
                onChange={(e) => handleFilterChange('bestOfferOnly', e.target.checked)}
                size="small"
              />
            }
            label="Best Offer Only"
          />

          <IconButton
            onClick={() => setExpanded(!expanded)}
            sx={{ ml: 'auto' }}
          >
            {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            <Typography variant="caption" sx={{ ml: 1 }}>
              {expanded ? 'Less' : 'More'} Filters
            </Typography>
          </IconButton>
        </Stack>

        {/* Advanced Filters - Collapsible */}
        <Collapse in={expanded}>
          <Stack spacing={2}>
            <Typography variant="subtitle2" color="text.secondary">
              Date Range
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                size="small"
                label="Start Date"
                type="date"
                value={filters.startDate || ''}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                size="small"
                label="End Date"
                type="date"
                value={filters.endDate || ''}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Stack>

            <Typography variant="subtitle2" color="text.secondary">
              Card Details
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} flexWrap="wrap">
              <Autocomplete
                freeSolo
                options={SPORTS_OPTIONS}
                value={filters.sport || ''}
                onChange={(_, value) => handleFilterChange('sport', value || undefined)}
                renderInput={(params) => (
                  <TextField {...params} label="Sport" size="small" sx={{ minWidth: 150 }} />
                )}
              />

              <TextField
                size="small"
                label="Player"
                value={filters.player || ''}
                onChange={(e) => handleFilterChange('player', e.target.value)}
                sx={{ minWidth: 150 }}
              />

              <TextField
                size="small"
                label="Year"
                value={filters.year || ''}
                onChange={(e) => handleFilterChange('year', e.target.value)}
                sx={{ minWidth: 100 }}
              />

              <Autocomplete
                freeSolo
                options={BRANDS_OPTIONS}
                value={filters.brand || ''}
                onChange={(_, value) => handleFilterChange('brand', value || undefined)}
                renderInput={(params) => (
                  <TextField {...params} label="Brand" size="small" sx={{ minWidth: 150 }} />
                )}
              />

              <TextField
                size="small"
                label="Set Name"
                value={filters.setName || ''}
                onChange={(e) => handleFilterChange('setName', e.target.value)}
                sx={{ minWidth: 150 }}
              />
            </Stack>

            <Typography variant="subtitle2" color="text.secondary">
              Grading & Condition
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Autocomplete
                freeSolo
                options={GRADERS_OPTIONS}
                value={filters.grader || ''}
                onChange={(_, value) => handleFilterChange('grader', value || undefined)}
                renderInput={(params) => (
                  <TextField {...params} label="Grader" size="small" sx={{ minWidth: 120 }} />
                )}
              />

              <TextField
                size="small"
                label="Grade"
                value={filters.grade || ''}
                onChange={(e) => handleFilterChange('grade', e.target.value)}
                sx={{ minWidth: 100 }}
              />

              <TextField
                size="small"
                label="Serial Number"
                value={filters.serial || ''}
                onChange={(e) => handleFilterChange('serial', e.target.value)}
                sx={{ minWidth: 150 }}
              />

              <TextField
                size="small"
                label="Parallel/Color"
                value={filters.parallel || ''}
                onChange={(e) => handleFilterChange('parallel', e.target.value)}
                sx={{ minWidth: 150 }}
              />
            </Stack>

            <FormControlLabel
              control={
                <Switch
                  checked={filters.includeShipping || false}
                  onChange={(e) => handleFilterChange('includeShipping', e.target.checked)}
                  size="small"
                />
              }
              label="Include shipping in total price"
            />
          </Stack>
        </Collapse>
      </Stack>
    </Paper>
  );
}

