import { NextRequest, NextResponse } from 'next/server';
import { SearchFilters, TSearchFilters } from '@/lib/schema';
import { ebayAdapter, mockAdapter } from '@/lib/adapters';

// Simple rate limiting with in-memory store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 30; // 30 requests per minute per IP

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const clientData = rateLimitStore.get(ip);

  if (!clientData) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (now > clientData.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (clientData.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  clientData.count++;
  return true;
}

export async function GET(req: NextRequest) {
  // Rate limiting
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Please try again later.' },
      { status: 429 }
    );
  }

  const url = new URL(req.url);
  const params = Object.fromEntries(url.searchParams.entries());
  
  // Parse and validate query parameters
  const parse = SearchFilters.safeParse({
    ...params,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    page: params.page ? Number(params.page) : 1,
    pageSize: params.pageSize ? Number(params.pageSize) : 50,
    bestOfferOnly: params.bestOfferOnly === 'true',
    includeShipping: params.includeShipping === 'true',
  });

  if (!parse.success) {
    return NextResponse.json(
      { error: 'Invalid query parameters', details: parse.error.flatten() },
      { status: 400 }
    );
  }

  const filters = parse.data as TSearchFilters;

  // Clamp page size to reasonable limits
  const pageSize = Math.min(Math.max(filters.pageSize, 1), 100);
  const mode = filters.mode || 'active';

  try {
    // For development, use mock adapter if eBay credentials are not configured
    const useEbayAdapter = process.env.EBAY_CLIENT_ID && process.env.EBAY_CLIENT_SECRET;
    const adapter = useEbayAdapter ? ebayAdapter : mockAdapter;

    const result = mode === 'sold' 
      ? await adapter.searchSold({ ...filters, pageSize }) 
      : await adapter.searchActive({ ...filters, pageSize });

    return NextResponse.json(result);
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json(
      { error: 'Search failed. Please try again.' },
      { status: 500 }
    );
  }
}

