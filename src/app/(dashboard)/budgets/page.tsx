import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import connectDB from '@/lib/db';
import Budget from '@/lib/db/models/budget.model';
import Transaction from '@/lib/db/models/transaction.model';
import { verifyToken } from '@/lib/auth/session';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { BudgetList } from '@/components/budgets/budget-list';
import { BudgetForm } from '@/components/budgets/budget-form';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface BudgetsPageProps {
  searchParams: { new?: string };
}

export default async function BudgetsPage({ searchParams }: BudgetsPageProps) {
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

  const budgets = await Budget.find({ userId: payload.userId, isActive: true })
    .sort({ createdAt: -1 })
    .lean();

  // Calculate spent amounts for each budget
  const budgetsWithSpent = await Promise.all(
    budgets.map(async (budget) => {
      const spent = await Transaction.aggregate([
        {
          $match: {
            userId: payload.userId,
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

      return {
        ...budget,
        spent: spent[0]?.total || 0,
      };
    })
  );

  const showNewDialog = searchParams.new === 'true';

  return (
    <div className="space-y-6">
      <PageHeader
        title="Budgets"
        description="Create and manage your spending budgets"
      >
        <Dialog defaultOpen={showNewDialog}>
          <DialogTrigger asChild>
            <Button className="gradient-bg">
              <Plus className="h-4 w-4 mr-2" />
              Create Budget
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Budget</DialogTitle>
            </DialogHeader>
            <BudgetForm />
          </DialogContent>
        </Dialog>
      </PageHeader>

      <BudgetList budgets={JSON.parse(JSON.stringify(budgetsWithSpent))} />
    </div>
  );
}