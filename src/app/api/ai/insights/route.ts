import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Transaction from '@/lib/db/models/transaction.model';
import { generateInsights } from '@/lib/ai/openai';
import { calculateFinancialMetrics, calculateMonthlyTrend } from '@/lib/ai/analysis';

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    // Get transactions from last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const transactions = await Transaction.find({
      userId,
      date: { $gte: sixMonthsAgo },
    }).lean();

    if (transactions.length === 0) {
      return NextResponse.json({
        insights: [
          {
            type: 'tip',
            title: 'Get Started',
            description: 'Add some transactions to get personalized insights!',
          },
        ],
        savingsScore: 50,
        recommendation: 'Start tracking your income and expenses to get AI-powered financial insights.',
      });
    }

    const metrics = calculateFinancialMetrics(transactions as any);
    const monthlyTrend = calculateMonthlyTrend(transactions as any);

    const insights = await generateInsights({
      totalIncome: metrics.totalIncome,
      totalExpenses: metrics.totalExpenses,
      topCategories: metrics.topCategories,
      monthlyTrend,
    });

    return NextResponse.json(insights);
  } catch (error) {
    console.error('AI Insights error:', error);
    
    // Return fallback insights on error
    return NextResponse.json({
      insights: [
        {
          type: 'tip',
          title: 'Track Regularly',
          description: 'Consistent tracking helps identify spending patterns.',
        },
        {
          type: 'tip',
          title: 'Set Budgets',
          description: 'Create budgets for your top spending categories.',
        },
      ],
      savingsScore: 50,
      recommendation: 'Continue tracking your expenses to get more personalized insights.',
    });
  }
}