'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MoreHorizontal, Pencil, Trash2, AlertTriangle } from 'lucide-react';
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
import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { CategoryIcon } from '@/components/shared/category-icon';
import { formatCurrency, formatPercentage } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';
import { useToast } from '@/hooks/use-toast';
import type { IBudget } from '@/lib/db/models/budget.model';

interface BudgetCardProps {
  budget: IBudget;
  onDelete?: () => void;
}

export function BudgetCard({ budget, onDelete }: BudgetCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const percentage = Math.min((budget.spent / budget.amount) * 100, 100);
  const isOverBudget = budget.spent > budget.amount;
  const isNearLimit = percentage >= budget.notificationThreshold && !isOverBudget;
  const remaining = budget.amount - budget.spent;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/budgets/${budget._id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete budget');
      }

      toast({
        title: 'Budget deleted',
        description: 'The budget has been deleted successfully.',
      });

      onDelete?.();
      router.refresh();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete budget',
        variant: 'destructive',
      });
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  return (
    <>
      <Card className="card-hover overflow-hidden">
        <div
          className="h-1"
          style={{ backgroundColor: budget.color }}
        />
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <CategoryIcon
                category={budget.category}
                type="expense"
                className="h-12 w-12"
                style={{ backgroundColor: `${budget.color}20`, color: budget.color }}
              />
              <div>
                <h3 className="font-semibold">{budget.name}</h3>
                <p className="text-sm text-muted-foreground capitalize">
                  {budget.category} • {budget.period}
                </p>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => router.push(`/budgets/${budget._id}`)}
                >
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

          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">
                {formatCurrency(budget.spent)}
              </span>
              <span className="text-muted-foreground">
                of {formatCurrency(budget.amount)}
              </span>
            </div>

            <Progress
              value={percentage}
              className="h-3"
              indicatorClassName={cn(
                isOverBudget
                  ? 'bg-finance-expense'
                  : isNearLimit
                  ? 'bg-warning'
                  : 'bg-finance-income'
              )}
            />

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                {isOverBudget && (
                  <Badge variant="destructive" className="gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Over budget
                  </Badge>
                )}
                {isNearLimit && (
                  <Badge variant="warning" className="gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Near limit
                  </Badge>
                )}
                {!isOverBudget && !isNearLimit && (
                  <Badge variant="success">On track</Badge>
                )}
              </div>
              <span className={cn(
                'font-medium',
                isOverBudget ? 'text-finance-expense' : 'text-muted-foreground'
              )}>
                {isOverBudget ? 'Over by ' : 'Remaining: '}
                {formatCurrency(Math.abs(remaining))}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        title="Delete Budget"
        description="Are you sure you want to delete this budget? This action cannot be undone."
        confirmText="Delete"
        onConfirm={handleDelete}
        isLoading={isDeleting}
        variant="destructive"
      />
    </>
  );
}