import { ITransaction } from '@/lib/db/models/transaction.model';

export function calculateFinancialMetrics(transactions: ITransaction[]) {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const savingsRate = totalIncome > 0 
    ? ((totalIncome - totalExpenses) / totalIncome) * 100 
    : 0;

  const categoryBreakdown = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  const topCategories = Object.entries(categoryBreakdown)
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return {
    totalIncome,
    totalExpenses,
    netSavings: totalIncome - totalExpenses,
    savingsRate,
    categoryBreakdown,
    topCategories,
  };
}

export function calculateMonthlyTrend(transactions: ITransaction[], months: number = 6) {
  const now = new Date();
  const trends: { month: string; income: number; expense: number }[] = [];

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthName = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
    
    const monthTransactions = transactions.filter(t => {
      const tDate = new Date(t.date);
      return tDate.getMonth() === date.getMonth() && 
             tDate.getFullYear() === date.getFullYear();
    });

    const income = monthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = monthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    trends.push({ month: monthName, income, expense });
  }

  return trends;
}

export function detectAnomalies(transactions: ITransaction[]) {
  const categoryAverages: Record<string, { sum: number; count: number }> = {};

  transactions.forEach(t => {
    if (t.type === 'expense') {
      if (!categoryAverages[t.category]) {
        categoryAverages[t.category] = { sum: 0, count: 0 };
      }
      categoryAverages[t.category].sum += t.amount;
      categoryAverages[t.category].count += 1;
    }
  });

  const anomalies: { transaction: ITransaction; reason: string }[] = [];

  transactions.forEach(t => {
    if (t.type === 'expense' && categoryAverages[t.category]) {
      const avg = categoryAverages[t.category].sum / categoryAverages[t.category].count;
      if (t.amount > avg * 2) {
        anomalies.push({
          transaction: t,
          reason: `This expense is ${((t.amount / avg - 1) * 100).toFixed(0)}% higher than your average ${t.category} expense`,
        });
      }
    }
  });

  return anomalies;
}