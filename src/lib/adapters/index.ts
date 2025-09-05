import { TSearchFilters, UnifiedSearchResponse } from '../schema';

export interface MarketplaceAdapter {
  searchActive(filters: TSearchFilters): Promise<UnifiedSearchResponse>;
  searchSold(filters: TSearchFilters): Promise<UnifiedSearchResponse>;
}

export { ebayAdapter } from './ebayAdapter';
export { mockAdapter } from './mockAdapter';

