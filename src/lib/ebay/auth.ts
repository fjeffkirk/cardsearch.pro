import axios from 'axios';

interface EbayTokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
}

interface CachedToken {
  access_token: string;
  expires_at: number;
}

let tokenCache: CachedToken | null = null;

export async function getEbayToken(): Promise<string> {
  // Check if we have a valid cached token
  if (tokenCache && tokenCache.expires_at > Date.now()) {
    return tokenCache.access_token;
  }

  const clientId = process.env.EBAY_CLIENT_ID;
  const clientSecret = process.env.EBAY_CLIENT_SECRET;
  const scope = process.env.EBAY_SCOPE || 'https://api.ebay.com/oauth/api_scope';

  if (!clientId || !clientSecret) {
    throw new Error('eBay credentials not configured');
  }

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  
  try {
    const response = await axios.post<EbayTokenResponse>(
      'https://api.ebay.com/identity/v1/oauth2/token',
      new URLSearchParams({
        grant_type: 'client_credentials',
        scope: scope,
      }),
      {
        headers: {
          'Authorization': `Basic ${credentials}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );

    const { access_token, expires_in } = response.data;
    
    // Cache the token with a buffer (expire 5 minutes early)
    tokenCache = {
      access_token,
      expires_at: Date.now() + (expires_in - 300) * 1000,
    };

    return access_token;
  } catch (error) {
    console.error('Failed to get eBay token:', error);
    throw new Error('Failed to authenticate with eBay API');
  }
}

export function getEbayBaseUrl(): string {
  const env = process.env.EBAY_ENV || 'PRODUCTION';
  return env === 'SANDBOX' 
    ? 'https://api.sandbox.ebay.com' 
    : 'https://api.ebay.com';
}

