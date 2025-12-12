'use client';

import Link from 'next/link';
import { ArrowRight, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { formatCurrency } from '@/lib/utils/format';
import { calculateDaysRemaining } from '@/lib/utils/calculations';
import { EmptyState } from '@/components/shared/empty-state';
import type { IGoal } from '@/lib/db/models/goal.model';

interface GoalsWidgetProps {
  goals: IGoal[];
}

export function GoalsWidget({ goals }: GoalsWidgetProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Financial Goals</CardTitle>
        <Link href="/goals">
          <Button variant="ghost" size="sm" className="gap-1">
            View all
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {goals.length === 0 ? (
          <EmptyState
            icon="target"
            title="No goals yet"
            description="Set a financial goal to get started"
          />
        ) : (
          <div className="space-y-4">
            {goals.slice(0, 3).map((goal) => {
              const percentage = (goal.currentAmount / goal.targetAmount) * 100;
              const daysRemaining = calculateDaysRemaining(goal.deadline);

              return (
                <div
                  key={goal._id.toString()}
                  className="p-4 rounded-lg border bg-muted/30"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="p-2 rounded-lg"
                      style={{ backgroundColor: `${goal.color}20` }}
                    >
                      <Target className="h-5 w-5" style={{ color: goal.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{goal.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {daysRemaining} days remaining
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{formatCurrency(goal.currentAmount)}</span>
                      <span className="text-muted-foreground">
                        {formatCurrency(goal.targetAmount)}
                      </span>
                    </div>
                    <Progress
                      value={percentage}
                      className="h-2"
                      indicatorClassName="bg-primary"
                      style={
                        {
                          '--progress-color': goal.color,
                        } as React.CSSProperties
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}