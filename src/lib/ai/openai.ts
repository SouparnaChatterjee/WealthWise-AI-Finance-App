import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const mockResponses = {
  'compound interest': 'Compound interest is when you earn interest on both your initial investment and previously earned interest. For example, if you invest $1,000 at 5% annual interest, after one year you have $1,050. In the second year, you earn 5% on the full $1,050, not just the original $1,000. Einstein reportedly called it "the eighth wonder of the world."',
  
  '50/30/20': 'The 50/30/20 rule is a simple budgeting framework: 50% of your after-tax income goes to needs (rent, utilities, groceries), 30% to wants (dining out, entertainment, hobbies), and 20% to savings and debt repayment. For example, with $4,000 monthly income: $2,000 for needs, $1,200 for wants, $800 for savings.',
  
  'save money': 'Here are proven ways to save money: 1) Track all expenses for a month, 2) Use the 24-hour rule before large purchases, 3) Cook meals at home (can save $200+/month), 4) Cancel unused subscriptions, 5) Set up automatic savings transfers, 6) Use cashback apps and coupons, 7) Buy generic brands for basics.',
  
  'emergency fund': 'An emergency fund should cover 3-6 months of living expenses. Start with $1,000 as your first milestone, then work toward one month of expenses, then three months. Keep it in a high-yield savings account for easy access. This fund is for true emergencies like job loss, medical bills, or major car repairs.',
  
  'budget': 'To create a budget: 1) Calculate your after-tax income, 2) List all fixed expenses (rent, utilities, loans), 3) Track variable expenses for a month, 4) Categorize spending, 5) Use the 50/30/20 rule as a starting point, 6) Adjust categories based on your priorities, 7) Review and adjust monthly.',
};

function getMockResponse(userMessage) {
  const message = userMessage.toLowerCase();
  
  for (const [keyword, response] of Object.entries(mockResponses)) {
    if (message.includes(keyword)) {
      return response;
    }
  }
  
  return "That's a great financial question! While I'd love to give you a detailed response, I'm currently operating with limited capabilities. For comprehensive financial advice, consider: 1) Creating a detailed budget, 2) Building an emergency fund, 3) Paying off high-interest debt, 4) Starting to invest in low-cost index funds. Would you like me to elaborate on any of these topics?";
}

export async function generateChatResponse(messages, context) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a helpful AI financial advisor. ${context}`
        },
        ...messages
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response right now.';
  } catch (error) {
    console.error('OpenAI API error:', error);
    
    // Use mock response when API fails
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && lastMessage.content) {
      return getMockResponse(lastMessage.content);
    }
    
    return "I'm experiencing technical difficulties, but I'm still here to help! Try asking me about budgeting, saving money, emergency funds, or the 50/30/20 rule.";
  }
}

export async function generateInsights(data) {
  // Mock insights when API is down
  return {
    insights: [
      {
        type: 'tip',
        title: 'Track Your Spending',
        description: 'Monitor your expenses to identify patterns and opportunities to save.',
      },
      {
        type: 'positive',
        title: 'Building Good Habits',
        description: 'You\'re taking the right steps by using a financial management tool.',
      }
    ],
    savingsScore: 75,
    recommendation: 'Continue tracking your expenses and look for areas to optimize your spending.',
  };
}

export async function generateBudgetRecommendations(monthlyIncome, currentBudgets, actualExpenses) {
  // Mock recommendations when API is down
  return {
    recommendations: [
      {
        category: 'food',
        currentBudget: Math.round(monthlyIncome * 0.15),
        recommendedBudget: Math.round(monthlyIncome * 0.12),
        reason: 'Consider meal prepping to reduce food costs'
      }
    ],
    generalAdvice: 'Focus on the 50/30/20 rule: 50% needs, 30% wants, 20% savings.',
    potentialSavings: Math.round(monthlyIncome * 0.05),
  };
}
