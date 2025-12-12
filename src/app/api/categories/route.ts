import { NextRequest, NextResponse } from 'next/server';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/lib/constants/categories';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    if (type === 'income') {
      return NextResponse.json({ categories: INCOME_CATEGORIES });
    }

    if (type === 'expense') {
      return NextResponse.json({ categories: EXPENSE_CATEGORIES });
    }

    return NextResponse.json({
      income: INCOME_CATEGORIES,
      expense: EXPENSE_CATEGORIES,
    });
  } catch (error) {
    console.error('Get categories error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}