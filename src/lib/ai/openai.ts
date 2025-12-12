import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default openai;

export async function generateChatResponse(
  messages: { role: 'user' | 'assistant' | 'system'; content: string }[],
  context?: string
) {
  const systemMessage = `You are WealthWise AI, a helpful and knowledgeable personal finance advisor. You help users with:
- Budgeting and expense tracking
- Saving strategies and tips
- Investment basics and guidance
- Debt management
- Financial goal setting

${context ? `User's Financial Context: ${context}` : ''}

Be concise, practical, and encouraging. Always provide actionable advice. If you don't know something, say so honestly. Never provide specific investment recommendations or guarantee returns.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      { role: 'system', content: systemMessage },
      ...messages,
    ],
    temperature: 0.7,
    max_tokens: 500,
  });

  return response.choices[0].message.content;
}

export async function generateInsights(financialData: {
  totalIncome: number;
  totalExpenses: number;
  topCategories: { name: string; amount: number }[];
  monthlyTrend: { month: string; income: number; expense: number }[];
}) {
  const prompt = `Analyze this financial data and provide 3-4 key insights:

Income: $${financialData.totalIncome}
Expenses: $${financialData.totalExpenses}
Savings Rate: ${(((financialData.totalIncome - financialData.totalExpenses) / financialData.totalIncome) * 100).toFixed(1)}%

Top Spending Categories:
${financialData.topCategories.map(c => `- ${c.name}: $${c.amount}`).join('\n')}

Monthly Trend (last 6 months):
${financialData.monthlyTrend.map(m => `- ${m.month}: Income $${m.income}, Expenses $${m.expense}`).join('\n')}

Provide insights in JSON format:
{
  "insights": [
    {
      "type": "positive" | "warning" | "tip",
      "title": "Brief title",
      "description": "Detailed insight"
    }
  ],
  "savingsScore": 1-100,
  "recommendation": "One key recommendation"
}`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'You are a financial analyst AI. Respond only with valid JSON.',
      },
      { role: 'user', content: prompt },
    ],
    temperature: 0.5,
    max_tokens: 600,
    response_format: { type: 'json_object' },
  });

  return JSON.parse(response.choices[0].message.content || '{}');
}

export async function generateBudgetRecommendations(
  income: number,
  currentBudgets: { category: string; amount: number; spent: number }[],
  expenses: { category: string; amount: number }[]
) {
  const prompt = `Based on this financial situation, suggest optimal budget allocations:

Monthly Income: $${income}

Current Budgets:
${currentBudgets.map(b => `- ${b.category}: $${b.amount} (spent: $${b.spent})`).join('\n')}

Actual Spending by Category:
${expenses.map(e => `- ${e.category}: $${e.amount}`).join('\n')}

Provide recommendations in JSON format:
{
  "recommendations": [
    {
      "category": "Category name",
      "currentBudget": number,
      "recommendedBudget": number,
      "reason": "Brief explanation"
    }
  ],
  "generalAdvice": "Overall budgeting advice",
  "potentialSavings": number
}`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'You are a budget optimization AI. Use the 50/30/20 rule as a baseline. Respond only with valid JSON.',
      },
      { role: 'user', content: prompt },
    ],
    temperature: 0.5,
    max_tokens: 800,
    response_format: { type: 'json_object' },
  });

  return JSON.parse(response.choices[0].message.content || '{}');
}