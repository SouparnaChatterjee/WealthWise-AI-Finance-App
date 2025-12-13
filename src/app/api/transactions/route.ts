import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Transaction from '@/lib/db/models/transaction.model';
import { transactionSchema } from '@/lib/validations/transaction.schema';

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id') || 'temp-user-id';
    
    await connectDB();

    const transactions = await Transaction.find({ userId })
      .sort({ date: -1 })
      .limit(50);

    return NextResponse.json({ transactions });
  } catch (error) {
    console.error('Get transactions error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch transactions' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id') || 'temp-user-id';
    
    await connectDB();

    const body = await request.json();
    
    // Validate input
    const validatedData = transactionSchema.safeParse(body);
    if (!validatedData.success) {
      return NextResponse.json(
        { error: validatedData.error.errors[0].message },
        { status: 400 }
      );
    }

    const transaction = await Transaction.create({
      ...validatedData.data,
      userId,
    });

    return NextResponse.json(
      { 
        message: 'Transaction created successfully',
        transaction 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create transaction error:', error);
    return NextResponse.json(
      { error: 'Failed to create transaction' },
      { status: 500 }
    );
  }
}
