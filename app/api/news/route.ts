import { NextRequest, NextResponse } from 'next/server';
import { fetchNews } from '@/lib/api-utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    const params = {
      query: searchParams.get('q') || undefined,
      category: searchParams.get('category') || undefined,
      country: searchParams.get('country') || 'us',
      from: searchParams.get('from') || undefined,
      to: searchParams.get('to') || undefined,
      sources: searchParams.get('sources') || undefined,
      pageSize: Number(searchParams.get('pageSize')) || 20,
      page: Number(searchParams.get('page')) || 1,
    };

    const data = await fetchNews(params);
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news' },
      { status: 500 }
    );
  }
}


