import { NextResponse } from 'next/server';
import { getEbayToken } from '@/lib/ebay/auth';

export async function GET() {
  try {
    const token = await getEbayToken();
    
    return NextResponse.json({ 
      success: true,
      token: token.substring(0, 10) + '...' // Don't expose full token in response
    });
  } catch (error) {
    console.error('Token generation failed:', error);
    return NextResponse.json(
      { error: 'Failed to generate eBay token' }, 
      { status: 500 }
    );
  }
}

