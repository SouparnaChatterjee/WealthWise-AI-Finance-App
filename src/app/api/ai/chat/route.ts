import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Transaction from '@/lib/db/models/transaction.model';
import { generateChatResponse } from '@/lib/ai/openai';
import { calculateFinancialMetrics } from '@/lib/ai/analysis';

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages are required' },
        { status: 400 }
      );
    }

    // Get user's financial context
    const transactions = await Transaction.find({ userId })
      .sort({ date: -1 })
      .limit(100)
      .lean();

    const metrics = calculateFinancialMetrics(transactions as any);
    
    const context = `
      Monthly Income: $${metrics.totalIncome.toFixed(2)}
      Monthly Expenses: $${metrics.totalExpenses.toFixed(2)}
      Net Savings: $${metrics.netSavings.toFixed(2)}
      Savings Rate: ${metrics.savingsRate.toFixed(1)}%
      Top Categories: ${metrics.topCategories.map(c => `${c.name}: $${c.amount.toFixed(2)}`).join(', ')}
    `;

    const response = await generateChatResponse(messages, context);

    return NextResponse.json({ message: response });
  } catch (error) {
    console.error('AI Chat error:', error);
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    );
  }
}