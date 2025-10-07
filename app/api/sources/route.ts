import { NextResponse } from 'next/server';
import { sourceReliabilityDatabase } from '@/lib/source-reliability';

export async function GET() {
  try {
    // Sort by credibility score
    const sortedSources = [...sourceReliabilityDatabase].sort(
      (a, b) => b.credibility_score - a.credibility_score
    );

    return NextResponse.json({
      sources: sortedSources,
      total: sortedSources.length,
    });
  } catch (error) {
    console.error('Sources API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sources' },
      { status: 500 }
    );
  }
}


