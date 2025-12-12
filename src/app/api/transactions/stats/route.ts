import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Transaction from '@/lib/db/models/transaction.model';
import { startOfMonth, endOfMonth, subMonths } from 'date-fns';

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const now = new Date();
    const currentMonthStart = startOfMonth(now);
    const currentMonthEnd = endOfMonth(now);
    const lastMonthStart = startOfMonth(subMonths(now, 1));
    const lastMonthEnd = endOfMonth(subMonths(now, 1));

    // Current month stats
    const currentMonthStats = await Transaction.aggregate([
      {
        $match: {
          userId: userId,
          date: { $gte: currentMonthStart, $lte: currentMonthEnd },
        },
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
        },
      },
    ]);

    // Last month stats for comparison
    const lastMonthStats = await Transaction.aggregate([
      {
        $match: {
          userId: userId,
          date: { $gte: lastMonthStart, $lte: lastMonthEnd },
        },
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
        },
      },
    ]);

    // Monthly trend (last 6 months)
    const sixMonthsAgo = subMonths(now, 5);
    const monthlyTrend = await Transaction.aggregate([
      {
        $match: {
          userId: userId,
          date: { $gte: startOfMonth(sixMonthsAgo) },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
            type: '$type',
          },
          total: { $sum: '$amount' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // Category breakdown
    const categoryBreakdown = await Transaction.aggregate([
      {
        $match: {
          userId: userId,
          type: 'expense',
          date: { $gte: currentMonthStart, $lte: currentMonthEnd },
        },
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
        },
      },
      { $sort: { total: -1 } },
    ]);

    // Process stats
    const currentIncome = currentMonthStats.find(s => s._id === 'income')?.total || 0;
    const currentExpense = currentMonthStats.find(s => s._id === 'expense')?.total || 0;
    const lastIncome = lastMonthStats.find(s => s._id === 'income')?.total || 0;
    const lastExpense = lastMonthStats.find(s => s._id === 'expense')?.total || 0;

    const incomeChange = lastIncome > 0 
      ? ((currentIncome - lastIncome) / lastIncome) * 100 
      : 0;
    const expenseChange = lastExpense > 0 
      ? ((currentExpense - lastExpense) / lastExpense) * 100 
      : 0;

    return NextResponse.json({
      totalIncome: currentIncome,
      totalExpenses: currentExpense,
      totalBalance: currentIncome - currentExpense,
      totalSavings: currentIncome - currentExpense,
      incomeChange,
      expenseChange,
      monthlyTrend,
      categoryBreakdown,
    });
  } catch (error) {
    console.error('Get stats error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}