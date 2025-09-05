import { TSearchFilters, UnifiedSearchResponse, UnifiedItem } from '../schema';
import type { MarketplaceAdapter } from './index';

// Mock data for development and testing
const mockItems: UnifiedItem[] = [
  {
    id: 'mock-1',
    title: '2023 Topps Chrome Mike Trout PSA 10 Gem Mint',
    image: 'https://via.placeholder.com/300x400?text=Mike+Trout+Card',
    url: 'https://example.com/item/1',
    marketplace: 'ebay',
    price: 89.99,
    currency: 'USD',
    shipping: 4.95,
    total: 94.94,
    bestOfferAcceptedPrice: 85.00,
    condition: 'New',
    endTime: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    startTime: new Date(Date.now() - 7 * 86400000).toISOString(), // Week ago
    seller: 'cardcollector123',
    location: 'United States',
    auction: false,
  },
  {
    id: 'mock-2',
    title: '2022 Panini Prizm Ja Morant Silver Prizm #3',
    image: 'https://via.placeholder.com/300x400?text=Ja+Morant+Card',
    url: 'https://example.com/item/2',
    marketplace: 'ebay',
    price: 125.50,
    currency: 'USD',
    shipping: 0,
    total: 125.50,
    condition: 'Near Mint',
    endTime: new Date(Date.now() - 2 * 86400000).toISOString(),
    startTime: new Date(Date.now() - 10 * 86400000).toISOString(),
    seller: 'sportscards_pro',
    location: 'United States',
    auction: true,
  },
  {
    id: 'mock-3',
    title: '2021 Topps Series 1 Ronald Acuna Jr. #1 BGS 9.5',
    image: 'https://via.placeholder.com/300x400?text=Acuna+Card',
    url: 'https://example.com/item/3',
    marketplace: 'ebay',
    price: 45.00,
    currency: 'USD',
    shipping: 3.99,
    total: 48.99,
    condition: 'Near Mint-Mint',
    endTime: new Date(Date.now() - 3 * 86400000).toISOString(),
    startTime: new Date(Date.now() - 7 * 86400000).toISOString(),
    seller: 'atlanta_cards',
    location: 'United States',
    auction: false,
  },
];

export const mockAdapter: MarketplaceAdapter = {
  async searchActive(filters: TSearchFilters): Promise<UnifiedSearchResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Filter items based on search query
    let filteredItems = mockItems.filter(item => 
      item.title.toLowerCase().includes(filters.q.toLowerCase())
    );
    
    // Apply price filters
    if (filters.minPrice) {
      filteredItems = filteredItems.filter(item => 
        item.price && item.price >= filters.minPrice!
      );
    }
    
    if (filters.maxPrice) {
      filteredItems = filteredItems.filter(item => 
        item.price && item.price <= filters.maxPrice!
      );
    }
    
    // Apply auction type filter
    if (filters.auctionType === 'auction') {
      filteredItems = filteredItems.filter(item => item.auction);
    } else if (filters.auctionType === 'bin') {
      filteredItems = filteredItems.filter(item => !item.auction);
    }
    
    // Pagination
    const startIndex = (filters.page - 1) * filters.pageSize;
    const paginatedItems = filteredItems.slice(startIndex, startIndex + filters.pageSize);
    
    return {
      items: paginatedItems,
      total: filteredItems.length,
      page: filters.page,
      pageSize: filters.pageSize,
    };
  },

  async searchSold(filters: TSearchFilters): Promise<UnifiedSearchResponse> {
    // For sold items, modify the mock data slightly
    const soldItems = mockItems.map(item => ({
      ...item,
      id: `sold-${item.id}`,
      title: `${item.title} - SOLD`,
      price: item.price ? item.price * 0.9 : null, // Sold for slightly less
      total: item.total ? item.total * 0.9 : null,
    }));
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Filter and paginate same as active
    let filteredItems = soldItems.filter(item => 
      item.title.toLowerCase().includes(filters.q.toLowerCase())
    );
    
    if (filters.minPrice) {
      filteredItems = filteredItems.filter(item => 
        item.price && item.price >= filters.minPrice!
      );
    }
    
    if (filters.maxPrice) {
      filteredItems = filteredItems.filter(item => 
        item.price && item.price <= filters.maxPrice!
      );
    }
    
    if (filters.auctionType === 'auction') {
      filteredItems = filteredItems.filter(item => item.auction);
    } else if (filters.auctionType === 'bin') {
      filteredItems = filteredItems.filter(item => !item.auction);
    }
    
    const startIndex = (filters.page - 1) * filters.pageSize;
    const paginatedItems = filteredItems.slice(startIndex, startIndex + filters.pageSize);
    
    return {
      items: paginatedItems,
      total: filteredItems.length,
      page: filters.page,
      pageSize: filters.pageSize,
    };
  },
};

