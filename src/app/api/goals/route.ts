import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Goals API is working!' });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('Received goal data:', body);
    
    return NextResponse.json({ 
      message: 'Goal received successfully',
      data: body 
    }, { status: 201 });
  } catch (error) {
    console.error('Goals API error:', error);
    return NextResponse.json({ error: 'Failed to process goal' }, { status: 500 });
  }
}
