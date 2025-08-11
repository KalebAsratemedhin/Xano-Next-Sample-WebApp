import { NextRequest, NextResponse } from 'next/server';
import { createJob } from '@/app/actions/jobs';
import { JobError } from '@/lib/jobs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const result = await createJob(body);
    
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof JobError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.statusCode }
      );
    }

    console.error('Create job API error:', error);
    return NextResponse.json(
      { message: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
} 