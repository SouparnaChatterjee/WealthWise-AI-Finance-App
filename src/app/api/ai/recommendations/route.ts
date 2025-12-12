import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Transaction from '@/lib/db/models/transaction.model';
import Budget from '@/lib/db/models/budget.model';
import { generateBudgetRecommendations } from '@/lib/ai/openai';
import { startOfMonth, endOfMonth } from 'date-fns';

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    // Get current month income
    const incomeResult = await Transaction.aggregate([
      {
        $match: {
          userId: userId,
          type: 'income',
          date: { $gte: monthStart, $lte: monthEnd },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' },
        },
      },
    ]);

    const monthlyIncome = incomeResult[0]?.total || 5000; // Default assumption

    // Get current budgets
    const budgets = await Budget.find({ userId, isActive: true }).lean();
    const currentBudgets = budgets.map((b) => ({
      category: b.category,
      amount: b.amount,
      spent: b.spent,
    }));

    // Get actual expenses by category
    const expensesByCategory = await Transaction.aggregate([
      {
        $match: {
          userId: userId,
          type: 'expense',
          date: { $gte: monthStart, $lte: monthEnd },
        },
      },
      {
        $group: {
          _id: '$category',
          amount: { $sum: '$amount' },
        },
      },
    ]);

    const expenses = expensesByCategory.map((e) => ({
      category: e._id,
      amount: e.amount,
    }));

    if (expenses.length === 0) {
      return NextResponse.json({
        recommendations: [],
        generalAdvice: 'Start tracking your expenses to get personalized budget recommendations.',
        potentialSavings: 0,
      });
    }

    const recommendations = await generateBudgetRecommendations(
      monthlyIncome,
      currentBudgets,
      expenses
    );

    return NextResponse.json(recommendations);
  } catch (error) {
    console.error('AI Recommendations error:', error);
    
    // Return fallback recommendations
    return NextResponse.json({
      recommendations: [
        {
          category: 'food',
          currentBudget: 500,
          recommendedBudget: 400,
          reason: 'Consider meal prepping to reduce dining out expenses.',
        },
        {
          category: 'entertainment',
          currentBudget: 200,
          recommendedBudget: 150,
          reason: 'Look for free or low-cost entertainment options.',
        },
      ],
      generalAdvice: 'Focus on reducing discretionary spending to increase your savings rate.',
      potentialSavings: 150,
    });
  }
}