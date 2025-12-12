import { cookies } from 'next/headers';
import { redirect, notFound } from 'next/navigation';
import connectDB from '@/lib/db';
import Goal from '@/lib/db/models/goal.model';
import { verifyToken } from '@/lib/auth/session';
import { PageHeader } from '@/components/shared/page-header';
import { GoalForm } from '@/components/goals/goal-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils/format';
import { formatDate } from '@/lib/utils/date';
import { calculateDaysRemaining } from '@/lib/utils/calculations';
import { Target, Calendar, TrendingUp, CheckCircle } from 'lucide-react';

interface GoalPageProps {
  params: { id: string };
}

export default async function GoalPage({ params }: GoalPageProps) {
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

  const goal = await Goal.findOne({
    _id: params.id,
    userId: payload.userId,
  }).lean();

  if (!goal) {
    notFound();
  }

  const percentage = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const daysRemaining = calculateDaysRemaining(goal.deadline);
  const remaining = goal.targetAmount - goal.currentAmount;
  const dailyTarget = daysRemaining > 0 ? remaining / daysRemaining : remaining;

  return (
    <div className="space-y-6">
      <PageHeader title={goal.name} description={goal.description || 'Financial goal'} />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Goal Overview */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" style={{ color: goal.color }} />
                Goal Progress
              </CardTitle>
              {goal.isCompleted && (
                <Badge variant="success" className="gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Completed
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold">{formatCurrency(goal.currentAmount)}</p>
                <p className="text-muted-foreground">
                  of {formatCurrency(goal.targetAmount)} target
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">
                  {percentage.toFixed(1)}%
                </p>
                <p className="text-muted-foreground">Complete</p>
              </div>
            </div>

            <Progress
              value={percentage}
              className="h-4"
              indicatorClassName={goal.isCompleted ? 'bg-finance-income' : ''}
              style={{ '--tw-bg-opacity': 1 } as React.CSSProperties}
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-muted">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Deadline</p>
                  <p className="font-medium">{formatDate(goal.deadline)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-muted">
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Days Left</p>
                  <p className="font-medium">{daysRemaining}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-muted">
                  <Target className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Remaining</p>
                  <p className="font-medium">{formatCurrency(remaining)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-muted">
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Daily Target</p>
                  <p className="font-medium">{formatCurrency(dailyTarget)}</p>
                </div>
              </div>
            </div>

            {/* Motivational Message */}
            {!goal.isCompleted && (
              <div className="p-4 rounded-xl gradient-bg text-white">
                <p className="font-semibold">💪 Keep Going!</p>
                <p className="text-sm text-emerald-100 mt-1">
                  {percentage >= 75
                    ? "You're almost there! Just a little more to reach your goal."
                    : percentage >= 50
                    ? "Great progress! You're more than halfway there."
                    : percentage >= 25
                    ? "Good start! Keep up the momentum."
                    : "Every journey starts with a single step. You've got this!"}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Edit Form */}
        <Card>
          <CardHeader>
            <CardTitle>Edit Goal</CardTitle>
          </CardHeader>
          <CardContent>
            <GoalForm goal={JSON.parse(JSON.stringify(goal))} mode="edit" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}