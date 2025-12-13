export const EXPENSE_CATEGORIES = [
  { id: 'housing', name: 'Housing', icon: 'home', color: '#6366F1' },
  { id: 'transportation', name: 'Transportation', icon: 'car', color: '#8B5CF6' },
  { id: 'food', name: 'Food & Dining', icon: 'utensils', color: '#EC4899' },
  { id: 'utilities', name: 'Utilities', icon: 'zap', color: '#F59E0B' },
  { id: 'healthcare', name: 'Healthcare', icon: 'heart', color: '#EF4444' },
  { id: 'insurance', name: 'Insurance', icon: 'shield', color: '#10B981' },
  { id: 'entertainment', name: 'Entertainment', icon: 'film', color: '#3B82F6' },
  { id: 'shopping', name: 'Shopping', icon: 'shopping-bag', color: '#F97316' },
  { id: 'education', name: 'Education', icon: 'book', color: '#14B8A6' },
  { id: 'personal', name: 'Personal Care', icon: 'user', color: '#A855F7' },
  { id: 'subscriptions', name: 'Subscriptions', icon: 'repeat', color: '#06B6D4' },
  { id: 'travel', name: 'Travel', icon: 'plane', color: '#0EA5E9' },
  { id: 'expense-gifts', name: 'Gifts & Donations', icon: 'gift', color: '#D946EF' },
  { id: 'expense-other', name: 'Other', icon: 'more-horizontal', color: '#6B7280' },
] as const;

export const INCOME_CATEGORIES = [
  { id: 'salary', name: 'Salary', icon: 'briefcase', color: '#10B981' },
  { id: 'freelance', name: 'Freelance', icon: 'laptop', color: '#3B82F6' },
  { id: 'investments', name: 'Investments', icon: 'trending-up', color: '#8B5CF6' },
  { id: 'rental', name: 'Rental Income', icon: 'home', color: '#F59E0B' },
  { id: 'business', name: 'Business', icon: 'store', color: '#EC4899' },
  { id: 'dividends', name: 'Dividends', icon: 'dollar-sign', color: '#14B8A6' },
  { id: 'refunds', name: 'Refunds', icon: 'refresh-cw', color: '#6366F1' },
  { id: 'income-gifts', name: 'Gifts', icon: 'gift', color: '#D946EF' },
  { id: 'income-other', name: 'Other', icon: 'more-horizontal', color: '#6B7280' },
] as const;

export const GOAL_CATEGORIES = [
  { id: 'emergency', name: 'Emergency Fund', icon: 'shield', color: '#EF4444' },
  { id: 'savings', name: 'General Savings', icon: 'piggy-bank', color: '#10B981' },
  { id: 'vacation', name: 'Vacation', icon: 'plane', color: '#0EA5E9' },
  { id: 'home', name: 'Home', icon: 'home', color: '#6366F1' },
  { id: 'car', name: 'Car', icon: 'car', color: '#8B5CF6' },
  { id: 'education-goal', name: 'Education', icon: 'graduation-cap', color: '#14B8A6' },
  { id: 'retirement', name: 'Retirement', icon: 'sunset', color: '#F59E0B' },
  { id: 'wedding', name: 'Wedding', icon: 'heart', color: '#EC4899' },
  { id: 'investment', name: 'Investment', icon: 'trending-up', color: '#3B82F6' },
  { id: 'goal-other', name: 'Other', icon: 'target', color: '#6B7280' },
] as const;

export function getCategoryById(id: string, type: 'income' | 'expense') {
  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  return categories.find(c => c.id === id) || categories[categories.length - 1];
}

export function getGoalCategoryById(id: string) {
  return GOAL_CATEGORIES.find(c => c.id === id) || GOAL_CATEGORIES[GOAL_CATEGORIES.length - 1];
}
