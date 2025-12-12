import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import Transaction from '@/lib/db/models/transaction.model';
import { verifyToken } from '@/lib/auth/session';
import { PageHeader } from '@/components/shared/page-header';
import { StatsCard } from '@/components/shared/stats-card';
import { IncomeExpenseChart } from '@/components/analytics/income-expense-chart';
import { CategoryBreakdown } from '@/components/analytics/category-breakdown';
import { TrendChart } from '@/components/analytics/trend-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatPercentage } from '@/lib/utils/format';
import { EXPENSE_CATEGORIES } from '@/lib/constants/categories';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { startOfMonth, endOfMonth, subMonths, format } from 'date-fns';

export default async function AnalyticsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  const payload = await verifyToken(token);
  if (!payload) {
    redirect('/login');
  }

  await connectDB();

  const now = new Date();
  const sixMonthsAgo = subMonths(now, 5);

  // Get all transactions for the last 6 months
  const transactions = await Transaction.find({
    userId: payload.userId,
    date: { $gte: startOfMonth(sixMonthsAgo) },
  }).lean();

  // Calculate monthly data
  const monthlyData: { month: string; income: number; expense: number }[] = [];
  const balanceTrend: { date: string; balance: number }[] = [];
  let runningBalance = 0;

  for (let i = 5; i >= 0; i--) {
    const date = subMonths(now, i);
    const monthStart = startOfMonth(date);
    const monthEnd = endOfMonth(date);
    const monthName = format(date, 'MMM');

    const monthTransactions = transactions.filter((t) => {
      const tDate = new Date(t.date);
      return tDate >= monthStart && tDate <= monthEnd;
    });

    const income = monthTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = monthTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    runningBalance += income - expense;

    monthlyData.push({ month: monthName, income, expense });
    balanceTrend.push({ date: monthName, balance: runningBalance });
  }

  // Current month stats
  const currentMonth = monthlyData[monthlyData.length - 1];
  const lastMonth = monthlyData[monthlyData.length - 2];

  const totalIncome = currentMonth.income;
  const totalExpenses = currentMonth.expense;
  const netSavings = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;

  const incomeChange =
    lastMonth.income > 0
      ? ((currentMonth.income - lastMonth.income) / lastMonth.income) * 100
      : 0;

  const expenseChange =
    lastMonth.expense > 0
      ? ((currentMonth.expense - lastMonth.expense) / lastMonth.expense) * 100
      : 0;

  // Category breakdown for current month
  const currentMonthStart = startOfMonth(now);
  const currentMonthEnd = endOfMonth(now);

  const categoryData = transactions
    .filter((t) => {
      const tDate = new Date(t.date);
      return (
        t.type === 'expense' &&
        tDate >= currentMonthStart &&
        tDate <= currentMonthEnd
      );
    })
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  const categoryBreakdown = Object.entries(categoryData)
    .map(([name, value]) => {
      const category = EXPENSE_CATEGORIES.find((c) => c.id === name);
      return {
        name: category?.name || name,
        value,
        color: category?.color || '#6B7280',
      };
    })
    .sort((a, b) => b.value - a.value);

  // Top spending categories
  const topCategories = categoryBreakdown.slice(0, 5);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Detailed insights into your financial activity"
      />

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Income"
          value={formatCurrency(totalIncome)}
          icon={ArrowUpRight}
          trend={{
            value: Math.abs(incomeChange),
            isPositive: incomeChange >= 0,
          }}
          description="this month"
        />
        <StatsCard
          title="Total Expenses"
          value={formatCurrency(totalExpenses)}
          icon={ArrowDownRight}
          trend={{
            value: Math.abs(expenseChange),
            isPositive: expenseChange <= 0,
          }}
          description="this month"
        />
        <StatsCard
          title="Net Savings"
          value={formatCurrency(netSavings)}
          icon={PiggyBank}
          description="this month"
        />
        <StatsCard
          title="Savings Rate"
          value={formatPercentage(savingsRate)}
          icon={TrendingUp}
          description="of income saved"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        <IncomeExpenseChart data={monthlyData} />
        <CategoryBreakdown data={categoryBreakdown} />
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-2">
        <TrendChart data={balanceTrend} title="Balance Trend" />

        {/* Top Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Top Spending Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCategories.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No expense data available
                </p>
              ) : (
                topCategories.map((category, index) => {
                  const percentage =
                    totalExpenses > 0
                      ? (category.value / totalExpenses) * 100
                      : 0;

                  return (
                    <div key={category.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-semibold text-muted-foreground">
                            #{index + 1}
                          </span>
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: category.color }}
                          />
                          <span className="font-medium">{category.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">
                            {formatCurrency(category.value)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatPercentage(percentage)}
                          </p>
                        </div>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${percentage}%`,
                            backgroundColor: category.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center p-4 rounded-xl bg-finance-income/10">
              <ArrowUpRight className="h-8 w-8 text-finance-income mx-auto mb-2" />
              <p className="text-2xl font-bold text-finance-income">
                {formatCurrency(totalIncome)}
              </p>
              <p className="text-sm text-muted-foreground">Total Income</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-finance-expense/10">
              <ArrowDownRight className="h-8 w-8 text-finance-expense mx-auto mb-2" />
              <p className="text-2xl font-bold text-finance-expense">
                {formatCurrency(totalExpenses)}
              </p>
              <p className="text-sm text-muted-foreground">Total Expenses</p>
            </div>
            <div className="text-center p-4 rounded-xl gradient-bg text-white">
              <Wallet className="h-8 w-8 mx-auto mb-2" />
              <p className="text-2xl font-bold">{formatCurrency(netSavings)}</p>
              <p className="text-sm text-emerald-100">Net Savings</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}