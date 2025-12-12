import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Budget from '@/lib/db/models/budget.model';
import Transaction from '@/lib/db/models/transaction.model';
import { budgetSchema } from '@/lib/validations/budget.schema';

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const budgets = await Budget.find({ userId, isActive: true })
      .sort({ createdAt: -1 })
      .lean();

    // Calculate spent amount for each budget
    const budgetsWithSpent = await Promise.all(
      budgets.map(async (budget) => {
        const spent = await Transaction.aggregate([
          {
            $match: {
              userId: userId,
              type: 'expense',
              category: budget.category,
              date: {
                $gte: new Date(budget.startDate),
                $lte: new Date(budget.endDate),
              },
            },
          },
          {
            $group: {
              _id: null,
              total: { $sum: '$amount' },
            },
          },
        ]);

        return {
          ...budget,
          spent: spent[0]?.total || 0,
        };
      })
    );

    return NextResponse.json({ budgets: budgetsWithSpent });
  } catch (error) {
    console.error('Get budgets error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch budgets' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const body = await request.json();

    const validatedData = budgetSchema.safeParse(body);
    if (!validatedData.success) {
      return NextResponse.json(
        { error: validatedData.error.errors[0].message },
        { status: 400 }
      );
    }

    // Check for existing budget with same category and overlapping dates
    const existingBudget = await Budget.findOne({
      userId,
      category: validatedData.data.category,
      isActive: true,
      $or: [
        {
          startDate: { $lte: validatedData.data.endDate },
          endDate: { $gte: validatedData.data.startDate },
        },
      ],
    });

    if (existingBudget) {
      return NextResponse.json(
        { error: 'A budget for this category already exists in this period' },
        { status: 400 }
      );
    }

    const budget = await Budget.create({
      ...validatedData.data,
      userId,
      spent: 0,
      isActive: true,
    });

    return NextResponse.json({ budget }, { status: 201 });
  } catch (error) {
    console.error('Create budget error:', error);
    return NextResponse.json(
      { error: 'Failed to create budget' },
      { status: 500 }
    );
  }
}