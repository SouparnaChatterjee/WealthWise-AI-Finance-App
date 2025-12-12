export const APP_CONFIG = {
  name: 'WealthWise',
  description: 'AI-Powered Finance Management',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  author: {
    name: 'Your Name',
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourprofile',
  },
  pagination: {
    defaultPageSize: 10,
    maxPageSize: 100,
  },
  limits: {
    maxTransactionsPerMonth: 1000,
    maxBudgets: 50,
    maxGoals: 20,
  },
};

export const BUDGET_RULES = {
  fiftyThirtyTwenty: {
    needs: 50,
    wants: 30,
    savings: 20,
  },
  needsCategories: ['housing', 'utilities', 'transportation', 'food', 'healthcare', 'insurance'],
  wantsCategories: ['entertainment', 'shopping', 'subscriptions', 'travel', 'personal'],
};