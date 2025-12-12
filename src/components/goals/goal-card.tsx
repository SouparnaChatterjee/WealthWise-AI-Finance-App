'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { MoreHorizontal, Pencil, Trash2, Plus, Target, Calendar, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { formatCurrency } from '@/lib/utils/format';
import { calculateDaysRemaining } from '@/lib/utils/calculations';
import { cn } from '@/lib/utils/cn';
import { useToast } from '@/hooks/use-toast';
import type { IGoal } from '@/lib/db/models/goal.model';

interface GoalCardProps {
  goal: IGoal;
  onUpdate?: () => void;
}

export function GoalCard({ goal, onUpdate }: GoalCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showContributeDialog, setShowContributeDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isContributing, setIsContributing] = useState(false);
  const [contributionAmount, setContributionAmount] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  const percentage = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const daysRemaining = calculateDaysRemaining(goal.deadline);
  const remaining = goal.targetAmount - goal.currentAmount;
  const isCompleted = goal.isCompleted || goal.currentAmount >= goal.targetAmount;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/goals/${goal._id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete goal');

      toast({
        title: 'Goal deleted',
        description: 'The goal has been deleted successfully.',
      });

      onUpdate?.();
      router.refresh();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete goal',
        variant: 'destructive',
      });
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  const handleContribute = async () => {
    if (!contributionAmount || parseFloat(contributionAmount) <= 0) return;

    setIsContributing(true);
    try {
      const response = await fetch(`/api/goals/${goal._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentAmount: goal.currentAmount + parseFloat(contributionAmount),
        }),
      });

      if (!response.ok) throw new Error('Failed to add contribution');

      toast({
        title: 'Contribution added',
        description: `${formatCurrency(parseFloat(contributionAmount))} added to your goal.`,
      });

      setContributionAmount('');
      setShowContributeDialog(false);
      onUpdate?.();
      router.refresh();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to add contribution',
        variant: 'destructive',
      });
    } finally {
      setIsContributing(false);
    }
  };

  return (
    <>
      <Card className={cn('card-hover overflow-hidden', isCompleted && 'border-finance-income')}>
        <div className="h-1" style={{ backgroundColor: goal.color }} />
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className="p-3 rounded-xl"
                style={{ backgroundColor: `${goal.color}20` }}
              >
                <Target className="h-6 w-6" style={{ color: goal.color }} />
              </div>
              <div>
                <h3 className="font-semibold">{goal.name}</h3>
                {goal.description && (
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {goal.description}
                  </p>
                )}
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => router.push(`/goals/${goal._id}`)}>
                  <Pencil className="h-4 w-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive"
                  onClick={() => setShowDeleteDialog(true)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{formatCurrency(goal.currentAmount)}</span>
              <span className="text-muted-foreground">of {formatCurrency(goal.targetAmount)}</span>
            </div>

            <Progress
              value={percentage}
              className="h-3"
              indicatorClassName={isCompleted ? 'bg-finance-income' : ''}
              style={{ '--progress-color': goal.color } as React.CSSProperties}
            />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {daysRemaining} days left
                </span>
                <span className="flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  {percentage.toFixed(0)}%
                </span>
              </div>
              {isCompleted ? (
                <Badge variant="success">Completed!</Badge>
              ) : (
                <Badge variant="outline">{formatCurrency(remaining)} to go</Badge>
              )}
            </div>

            {!isCompleted && (
              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={() => setShowContributeDialog(true)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Contribution
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Contribute Dialog */}
      <Dialog open={showContributeDialog} onOpenChange={setShowContributeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Contribution</DialogTitle>
            <DialogDescription>
              Add money towards your &quot;{goal.name}&quot; goal.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contribution">Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                <Input
                  id="contribution"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  className="pl-7"
                  value={contributionAmount}
                  onChange={(e) => setContributionAmount(e.target.value)}
                />
              </div>
              <p className="text-sm text-muted-foreground">
                Remaining: {formatCurrency(remaining)}
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowContributeDialog(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 gradient-bg"
                onClick={handleContribute}
                disabled={isContributing || !contributionAmount}
              >
                {isContributing ? 'Adding...' : 'Add Contribution'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        title="Delete Goal"
        description="Are you sure you want to delete this goal? This action cannot be undone."
        confirmText="Delete"
        onConfirm={handleDelete}
        isLoading={isDeleting}
        variant="destructive"
      />
    </>
  );
}