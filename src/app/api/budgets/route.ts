import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Budget from '@/lib/db/models/budget.model';

export async function GET(request: NextRequest) {
  try {
    const userId = 'temp-user-id';
    await connectDB();
    const budgets = await Budget.find({ userId });
    return NextResponse.json({ budgets });
  } catch (error) {
    console.error('Get budgets error:', error);
    return NextResponse.json({ error: 'Failed to fetch budgets' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = 'temp-user-id';
    await connectDB();

    const body = await request.json();
    console.log('Creating budget with data:', body);

    const budgetData = {
      userId,
      name: body.name,
      category: body.category,
      amount: Number(body.amount),
      period: body.period || 'monthly',
      color: body.color || '#10b981',
      notificationThreshold: body.notificationThreshold || 80,
    };

    const budget = await Budget.create(budgetData);

    return NextResponse.json({ 
      message: 'Budget created successfully',
      budget 
    }, { status: 201 });
  } catch (error) {
    console.error('Create budget error:', error);
    return NextResponse.json({ error: 'Failed to create budget: ' + error.message }, { status: 500 });
  }
}
