import axios from 'axios';
import { TSearchFilters } from '../schema';
import { getEbayBaseUrl } from './auth';

interface EbayFindingResponse {
  findCompletedItemsResponse: [{
    ack: string[];
    searchResult: [{
      '@count': string;
      item?: EbayCompletedItem[];
    }];
    paginationOutput: [{
      pageNumber: string[];
      entriesPerPage: string[];
      totalPages: string[];
      totalEntries: string[];
    }];
  }];
}

interface EbayCompletedItem {
  itemId: string[];
  title: string[];
  globalId: string[];
  primaryCategory: [{
    categoryId: string[];
    categoryName: string[];
  }];
  galleryURL?: string[];
  viewItemURL: string[];
  location: string[];
  country: string[];
  shippingInfo: [{
    shippingServiceCost: [{
      '@currencyId': string;
      __value__: string;
    }];
    shippingType: string[];
    shipToLocations: string[];
  }];
  sellingStatus: [{
    currentPrice: [{
      '@currencyId': string;
      __value__: string;
    }];
    convertedCurrentPrice: [{
      '@currencyId': string;
      __value__: string;
    }];
    bidCount?: string[];
    sellingState: string[];
  }];
  listingInfo: [{
    listingType: string[];
    gift: string[];
    watchCount?: string[];
    bestOfferEnabled?: string[];
    buyItNowAvailable?: string[];
    startTime: string[];
    endTime: string[];
  }];
  returnsAccepted: string[];
  condition?: [{
    conditionId: string[];
    conditionDisplayName: string[];
  }];
  topRatedListing: string[];
  sellerInfo: [{
    sellerUserName: string[];
    feedbackScore: string[];
    positiveFeedbackPercent: string[];
    feedbackRatingStar: string[];
    topRatedSeller: string[];
  }];
}

export async function searchSold(filters: TSearchFilters) {
  const baseUrl = getEbayBaseUrl().replace('/api.', '/svcs.');
  
  // Build query parameters for Finding API
  const params = new URLSearchParams();
  
  // Service and operation
  params.append('OPERATION-NAME', 'findCompletedItems');
  params.append('SERVICE-VERSION', '1.0.0');
  params.append('SECURITY-APPNAME', process.env.EBAY_CLIENT_ID || '');
  params.append('RESPONSE-DATA-FORMAT', 'JSON');
  
  // Basic search
  params.append('keywords', filters.q);
  
  // Pagination
  const entriesPerPage = Math.min(filters.pageSize, 100);
  params.append('paginationInput.entriesPerPage', entriesPerPage.toString());
  params.append('paginationInput.pageNumber', filters.page.toString());
  
  // Category filter for trading cards
  params.append('categoryId', '212'); // Sports Mem, Cards & Fan Shop
  
  // Item filters
  let filterIndex = 0;
  
  // Sold items only
  params.append(`itemFilter(${filterIndex}).name`, 'SoldItemsOnly');
  params.append(`itemFilter(${filterIndex}).value`, 'true');
  filterIndex++;
  
  // Price range
  if (filters.minPrice) {
    params.append(`itemFilter(${filterIndex}).name`, 'MinPrice');
    params.append(`itemFilter(${filterIndex}).value`, filters.minPrice.toString());
    params.append(`itemFilter(${filterIndex}).paramName`, 'Currency');
    params.append(`itemFilter(${filterIndex}).paramValue`, 'USD');
    filterIndex++;
  }
  
  if (filters.maxPrice) {
    params.append(`itemFilter(${filterIndex}).name`, 'MaxPrice');
    params.append(`itemFilter(${filterIndex}).value`, filters.maxPrice.toString());
    params.append(`itemFilter(${filterIndex}).paramName`, 'Currency');
    params.append(`itemFilter(${filterIndex}).paramValue`, 'USD');
    filterIndex++;
  }
  
  // Date range (end time for sold items)
  if (filters.startDate) {
    params.append(`itemFilter(${filterIndex}).name`, 'EndTimeFrom');
    params.append(`itemFilter(${filterIndex}).value`, filters.startDate);
    filterIndex++;
  }
  
  if (filters.endDate) {
    params.append(`itemFilter(${filterIndex}).name`, 'EndTimeTo');
    params.append(`itemFilter(${filterIndex}).value`, filters.endDate);
    filterIndex++;
  }
  
  // Auction type
  if (filters.auctionType === 'auction') {
    params.append(`itemFilter(${filterIndex}).name`, 'ListingType');
    params.append(`itemFilter(${filterIndex}).value`, 'Auction');
    filterIndex++;
  } else if (filters.auctionType === 'bin') {
    params.append(`itemFilter(${filterIndex}).name`, 'ListingType');
    params.append(`itemFilter(${filterIndex}).value`, 'FixedPrice');
    filterIndex++;
  }
  
  // Sort order
  params.append('sortOrder', 'EndTimeSoonest');
  
  try {
    const response = await axios.get<EbayFindingResponse>(
      `${baseUrl}/services/search/FindingService/v1`,
      { params }
    );

    return response.data;
  } catch (error) {
    console.error('eBay Finding API error:', error);
    throw new Error('Failed to search sold eBay listings');
  }
}

export function mapEbayCompletedItem(item: EbayCompletedItem, includeShipping = false) {
  const price = parseFloat(item.sellingStatus[0].currentPrice[0].__value__);
  const shipping = item.shippingInfo[0].shippingServiceCost?.[0]?.__value__ 
    ? parseFloat(item.shippingInfo[0].shippingServiceCost[0].__value__) 
    : null;
  
  const total = includeShipping && shipping ? price + shipping : price;
  
  // Try to detect best offer accepted (heuristic)
  const isAuction = item.listingInfo[0].listingType[0] === 'Auction';
  const bestOfferEnabled = item.listingInfo[0].bestOfferEnabled?.[0] === 'true';
  
  // If it's not an auction and has best offer enabled, assume it might be a best offer acceptance
  const bestOfferAcceptedPrice = !isAuction && bestOfferEnabled ? price : null;

  return {
    id: item.itemId[0],
    title: item.title[0],
    image: item.galleryURL?.[0] || null,
    url: item.viewItemURL[0],
    marketplace: 'ebay' as const,
    price,
    currency: item.sellingStatus[0].currentPrice[0]['@currencyId'],
    shipping,
    total,
    bestOfferAcceptedPrice,
    condition: item.condition?.[0]?.conditionDisplayName?.[0] || null,
    endTime: item.listingInfo[0].endTime[0],
    startTime: item.listingInfo[0].startTime[0],
    seller: item.sellerInfo[0].sellerUserName[0],
    location: item.country[0],
    auction: isAuction,
  };
}

