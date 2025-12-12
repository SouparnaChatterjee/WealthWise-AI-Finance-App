'use client';

import { GoalCard } from './goal-card';
import { EmptyState } from '@/components/shared/empty-state';
import type { IGoal } from '@/lib/db/models/goal.model';

interface GoalListProps {
  goals: IGoal[];
  onRefresh?: () => void;
}

export function GoalList({ goals, onRefresh }: GoalListProps) {
  if (goals.length === 0) {
    return (
      <EmptyState
        icon="target"
        title="No goals yet"
        description="Set your first financial goal to start tracking your progress."
        actionLabel="Create Goal"
        actionHref="/goals?new=true"
      />
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {goals.map((goal) => (
        <GoalCard
          key={goal._id.toString()}
          goal={goal}
          onUpdate={onRefresh}
        />
      ))}
    </div>
  );
}