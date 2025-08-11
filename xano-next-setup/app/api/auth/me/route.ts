import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/app/actions/auth';

export async function GET() {
  try {
    const user = await getCurrentUser();

    console.log('current User:', user);
    
    if (!user) {
      return NextResponse.json(
        { message: 'Not authenticated' },
        { status: 401 }
      );
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Get current user API error:', error);
    return NextResponse.json(
      { message: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
} 