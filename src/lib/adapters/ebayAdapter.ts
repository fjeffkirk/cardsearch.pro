import { TSearchFilters, UnifiedSearchResponse } from '../schema';
import { searchActive, mapEbayItemSummary } from '../ebay/browse';
import { searchSold, mapEbayCompletedItem } from '../ebay/finding';
import type { MarketplaceAdapter } from './index';

export const ebayAdapter: MarketplaceAdapter = {
  async searchActive(filters: TSearchFilters): Promise<UnifiedSearchResponse> {
    try {
      const response = await searchActive(filters);
      
      const items = (response.itemSummaries || []).map(item => 
        mapEbayItemSummary(item, filters.includeShipping)
      );

      return {
        items,
        total: response.total,
        page: filters.page,
        pageSize: filters.pageSize,
      };
    } catch (error) {
      console.error('eBay active search error:', error);
      return {
        items: [],
        total: 0,
        page: filters.page,
        pageSize: filters.pageSize,
      };
    }
  },

  async searchSold(filters: TSearchFilters): Promise<UnifiedSearchResponse> {
    try {
      const response = await searchSold(filters);
      const searchResult = response.findCompletedItemsResponse[0].searchResult[0];
      const paginationOutput = response.findCompletedItemsResponse[0].paginationOutput[0];
      
      const items = (searchResult.item || []).map(item => 
        mapEbayCompletedItem(item, filters.includeShipping)
      );

      const total = parseInt(paginationOutput.totalEntries[0]);

      return {
        items,
        total,
        page: filters.page,
        pageSize: filters.pageSize,
      };
    } catch (error) {
      console.error('eBay sold search error:', error);
      return {
        items: [],
        total: 0,
        page: filters.page,
        pageSize: filters.pageSize,
      };
    }
  },
};

