'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { formatCurrency } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';
import { EmptyState } from '@/components/shared/empty-state';
import type { IBudget } from '@/lib/db/models/budget.model';

interface BudgetProgressProps {
  budgets: IBudget[];
}

export function BudgetProgress({ budgets }: BudgetProgressProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Budget Progress</CardTitle>
        <Link href="/budgets">
          <Button variant="ghost" size="sm" className="gap-1">
            View all
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {budgets.length === 0 ? (
          <EmptyState
            icon="piggy-bank"
            title="No budgets yet"
            description="Create a budget to track your spending"
          />
        ) : (
          <div className="space-y-4">
            {budgets.slice(0, 4).map((budget) => {
              const percentage = Math.min((budget.spent / budget.amount) * 100, 100);
              const isOverBudget = budget.spent > budget.amount;

              return (
                <div key={budget._id.toString()} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{budget.name}</span>
                    <span className={cn(
                      isOverBudget ? 'text-finance-expense' : 'text-muted-foreground'
                    )}>
                      {formatCurrency(budget.spent)} / {formatCurrency(budget.amount)}
                    </span>
                  </div>
                  <Progress
                    value={percentage}
                    className="h-2"
                    indicatorClassName={cn(
                      isOverBudget
                        ? 'bg-finance-expense'
                        : percentage > 80
                        ? 'bg-warning'
                        : 'bg-finance-income'
                    )}
                  />
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}