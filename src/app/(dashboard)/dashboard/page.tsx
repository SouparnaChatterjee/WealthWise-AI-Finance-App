import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import Transaction from '@/lib/db/models/transaction.model';
import Budget from '@/lib/db/models/budget.model';
import Goal from '@/lib/db/models/goal.model';
import { verifyToken } from '@/lib/auth/session';
import { OverviewCards } from '@/components/dashboard/overview-cards';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { SpendingChart } from '@/components/dashboard/spending-chart';
import { BudgetProgress } from '@/components/dashboard/budget-progress';
import { GoalsWidget } from '@/components/dashboard/goals-widget';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { AIInsightsCard } from '@/components/ai/ai-insights-card';
import { PageHeader } from '@/components/shared/page-header';
import { Skeleton } from '@/components/ui/skeleton';
import { startOfMonth, endOfMonth, subMonths, format } from 'date-fns';

async function getDashboardData(userId: string) {
  await connectDB();

  const now = new Date();
  const currentMonthStart = startOfMonth(now);
  const currentMonthEnd = endOfMonth(now);
  const lastMonthStart = startOfMonth(subMonths(now, 1));
  const lastMonthEnd = endOfMonth(subMonths(now, 1));

  // Get current month transactions
  const currentMonthTransactions = await Transaction.aggregate([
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

  // Get last month transactions for comparison
  const lastMonthTransactions = await Transaction.aggregate([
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

  // Get monthly trend (last 6 months)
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

  // Process monthly trend data
  const trendData: { month: string; income: number; expense: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const date = subMonths(now, i);
    const month = format(date, 'MMM');
    const year = date.getFullYear();
    const monthNum = date.getMonth() + 1;

    const income = monthlyTrend.find(
      (t) => t._id.year === year && t._id.month === monthNum && t._id.type === 'income'
    )?.total || 0;

    const expense = monthlyTrend.find(
      (t) => t._id.year === year && t._id.month === monthNum && t._id.type === 'expense'
    )?.total || 0;

    trendData.push({ month, income, expense });
  }

  // Get recent transactions
  const recentTransactions = await Transaction.find({ userId })
    .sort({ date: -1 })
    .limit(5)
    .lean();

  // Get budgets with spent amounts
  const budgets = await Budget.find({ userId, isActive: true }).lean();
  const budgetsWithSpent = await Promise.all(
    budgets.map(async (budget) => {
      const spent = await Transaction.aggregate([
        {
          $match: {
            userId: userId,
            type: 'expense',
            category: budget.category,
            date: {
              $gte: new Date(budget.startDate),
              $lte: new Date(budget.endDate),
            },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$amount' },
          },
        },
      ]);
      return { ...budget, spent: spent[0]?.total || 0 };
    })
  );

  // Get goals
  const goals = await Goal.find({ userId, isCompleted: false })
    .sort({ deadline: 1 })
    .limit(3)
    .lean();

  // Calculate stats
  const currentIncome = currentMonthTransactions.find((t) => t._id === 'income')?.total || 0;
  const currentExpense = currentMonthTransactions.find((t) => t._id === 'expense')?.total || 0;
  const lastIncome = lastMonthTransactions.find((t) => t._id === 'income')?.total || 0;
  const lastExpense = lastMonthTransactions.find((t) => t._id === 'expense')?.total || 0;

  const incomeChange = lastIncome > 0 ? ((currentIncome - lastIncome) / lastIncome) * 100 : 0;
  const expenseChange = lastExpense > 0 ? ((currentExpense - lastExpense) / lastExpense) * 100 : 0;

  return {
    overview: {
      totalBalance: currentIncome - currentExpense,
      totalIncome: currentIncome,
      totalExpenses: currentExpense,
      totalSavings: currentIncome - currentExpense,
      incomeChange,
      expenseChange,
    },
    trendData,
    recentTransactions: JSON.parse(JSON.stringify(recentTransactions)),
    budgets: JSON.parse(JSON.stringify(budgetsWithSpent)),
    goals: JSON.parse(JSON.stringify(goals)),
  };
}

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  const payload = await verifyToken(token);
  if (!payload) {
    redirect('/login');
  }

  const data = await getDashboardData(payload.userId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's your financial overview."
      />

      {/* Overview Cards */}
      <OverviewCards data={data.overview} />

      {/* Charts and Widgets */}
      <div className="grid gap-6 lg:grid-cols-3">
        <SpendingChart data={data.trendData} />
        <QuickActions />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <RecentTransactions transactions={data.recentTransactions} />
          <Suspense fallback={<Skeleton className="h-[400px]" />}>
            <AIInsightsCard />
          </Suspense>
        </div>
        <div className="space-y-6">
          <BudgetProgress budgets={data.budgets} />
          <GoalsWidget goals={data.goals} />
        </div>
      </div>
    </div>
  );
}