'use client';

import { BudgetCard } from './budget-card';
import { EmptyState } from '@/components/shared/empty-state';
import type { IBudget } from '@/lib/db/models/budget.model';

interface BudgetListProps {
  budgets: IBudget[];
  onRefresh?: () => void;
}

export function BudgetList({ budgets, onRefresh }: BudgetListProps) {
  if (budgets.length === 0) {
    return (
      <EmptyState
        icon="piggy-bank"
        title="No budgets yet"
        description="Create your first budget to start tracking your spending limits."
        actionLabel="Create Budget"
        actionHref="/budgets?new=true"
      />
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {budgets.map((budget) => (
        <BudgetCard
          key={budget._id.toString()}
          budget={budget}
          onDelete={onRefresh}
        />
      ))}
    </div>
  );
}