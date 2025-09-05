import { z } from 'zod';

export const SearchMode = z.enum(['active', 'sold']);

export const SearchFilters = z.object({
  q: z.string().min(1),
  mode: SearchMode.default('active'),
  marketplace: z.enum(['ebay', 'all']).default('ebay'),
  minPrice: z.number().min(0, "Minimum price cannot be negative").optional(),
  maxPrice: z.number().min(0, "Maximum price cannot be negative").optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  auctionType: z.enum(['all', 'auction', 'bin']).default('all'),
  bestOfferOnly: z.boolean().optional(),
  sport: z.string().optional(),
  player: z.string().optional(),
  year: z.string().optional(),
  brand: z.string().optional(),
  setName: z.string().optional(),
  grader: z.string().optional(),
  grade: z.string().optional(),
  serial: z.string().optional(),
  parallel: z.string().optional(),
  includeShipping: z.boolean().optional(),
  page: z.number().default(1),
  pageSize: z.number().default(50),
}).refine((data) => {
  if (data.minPrice && data.maxPrice && data.minPrice > data.maxPrice) {
    return false;
  }
  return true;
}, {
  message: "Maximum price must be greater than minimum price",
  path: ["maxPrice"],
});

export type TSearchFilters = z.infer<typeof SearchFilters>;

export type UnifiedItem = {
  id: string;
  title: string;
  image: string | null;
  url: string;
  marketplace: 'ebay';
  price: number | null;              // listed or final
  currency: string | null;
  shipping: number | null;
  total: number | null;              // price + shipping if includeShipping
  bestOfferAcceptedPrice?: number | null;
  condition?: string | null;
  endTime?: string | null;           // sold or auction end
  startTime?: string | null;
  seller?: string | null;
  location?: string | null;
  auction?: boolean;
};

export type UnifiedSearchResponse = {
  items: UnifiedItem[];
  total: number;
  page: number;
  pageSize: number;
};

export type SavedSearch = {
  id: string;
  name: string;
  params: TSearchFilters;
  createdAt: string;
};

