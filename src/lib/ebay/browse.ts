import axios from 'axios';
import { getEbayToken, getEbayBaseUrl } from './auth';
import { TSearchFilters } from '../schema';

interface EbaySearchResponse {
  href: string;
  total: number;
  next?: string;
  prev?: string;
  limit: number;
  offset: number;
  itemSummaries?: EbayItemSummary[];
}

interface EbayItemSummary {
  itemId: string;
  title: string;
  leafCategoryIds: string[];
  categories: Array<{
    categoryId: string;
    categoryName: string;
  }>;
  image?: {
    imageUrl: string;
  };
  price?: {
    value: string;
    currency: string;
  };
  itemWebUrl: string;
  seller: {
    username: string;
    feedbackPercentage: string;
    feedbackScore: number;
  };
  condition?: string;
  conditionId?: string;
  thumbnailImages?: Array<{
    imageUrl: string;
  }>;
  shippingOptions?: Array<{
    shippingCost: {
      value: string;
      currency: string;
    };
    shippingCostType: string;
  }>;
  buyingOptions?: string[];
  itemLocation?: {
    postalCode?: string;
    country?: string;
  };
  itemEndDate?: string;
  itemStartDate?: string;
}

export async function searchActive(filters: TSearchFilters) {
  const token = await getEbayToken();
  const baseUrl = getEbayBaseUrl();
  
  // Build query parameters
  const params = new URLSearchParams();
  
  // Basic search query
  params.append('q', filters.q);
  
  // Limit and offset for pagination
  const limit = Math.min(filters.pageSize, 100);
  const offset = (filters.page - 1) * limit;
  params.append('limit', limit.toString());
  params.append('offset', offset.toString());
  
  // Price filters
  if (filters.minPrice || filters.maxPrice) {
    const priceFilter = [];
    if (filters.minPrice) priceFilter.push(`price:[${filters.minPrice}`);
    if (filters.maxPrice) priceFilter.push(`${filters.maxPrice}]`);
    if (priceFilter.length === 1 && filters.minPrice) priceFilter.push('..]');
    if (priceFilter.length === 1 && filters.maxPrice) priceFilter.unshift('[..');
    params.append('filter', `price:${priceFilter.join('')},priceCurrency:USD`);
  }
  
  // Auction type filter
  if (filters.auctionType === 'auction') {
    params.append('filter', 'buyingOptions:{AUCTION}');
  } else if (filters.auctionType === 'bin') {
    params.append('filter', 'buyingOptions:{FIXED_PRICE}');
  }
  
  // Category filter for trading cards (typical category IDs)
  params.append('category_ids', '212,4721'); // Sports Mem, Cards & Fan Shop
  
  // Sort by relevance by default, could add more options
  params.append('sort', 'price'); // or 'newlyListed', 'endingSoonest'
  
  try {
    const response = await axios.get<EbaySearchResponse>(
      `${baseUrl}/buy/browse/v1/item_summary/search`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'X-EBAY-C-MARKETPLACE-ID': 'EBAY_US',
          'X-EBAY-C-ENDUSERCTX': 'contextualLocation=country%3DUS%2Czip%3D19406',
        },
        params,
      }
    );

    return response.data;
  } catch (error) {
    console.error('eBay Browse API error:', error);
    throw new Error('Failed to search eBay listings');
  }
}

export function mapEbayItemSummary(item: EbayItemSummary, includeShipping = false) {
  const price = item.price ? parseFloat(item.price.value) : null;
  const shipping = item.shippingOptions?.[0]?.shippingCost 
    ? parseFloat(item.shippingOptions[0].shippingCost.value) 
    : null;
  
  const total = price && includeShipping && shipping 
    ? price + shipping 
    : price;

  return {
    id: item.itemId,
    title: item.title,
    image: item.image?.imageUrl || item.thumbnailImages?.[0]?.imageUrl || null,
    url: item.itemWebUrl,
    marketplace: 'ebay' as const,
    price,
    currency: item.price?.currency || null,
    shipping,
    total,
    condition: item.condition || null,
    endTime: item.itemEndDate || null,
    startTime: item.itemStartDate || null,
    seller: item.seller?.username || null,
    location: item.itemLocation?.country || null,
    auction: item.buyingOptions?.includes('AUCTION') || false,
  };
}

