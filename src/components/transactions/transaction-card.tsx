'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { CategoryIcon } from '@/components/shared/category-icon';
import { formatCurrency } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';
import { useToast } from '@/hooks/use-toast';
import type { ITransaction } from '@/lib/db/models/transaction.model';

interface TransactionCardProps {
  transaction: ITransaction;
  compact?: boolean;
  onDelete?: () => void;
}

export function TransactionCard({
  transaction,
  compact = false,
  onDelete,
}: TransactionCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/transactions/${transaction._id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete transaction');
      }

      toast({
        title: 'Transaction deleted',
        description: 'The transaction has been deleted successfully.',
      });

      onDelete?.();
      router.refresh();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete transaction',
        variant: 'destructive',
      });
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  if (compact) {
    return (
      <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
        <CategoryIcon
          category={transaction.category}
          type={transaction.type}
          className="h-10 w-10"
        />
        <div className="flex-1 min-w-0">
          <p className="font-medium truncate">{transaction.description}</p>
          <p className="text-sm text-muted-foreground">
            {format(new Date(transaction.date), 'MMM d, yyyy')}
          </p>
        </div>
        <p
          className={cn(
            'font-semibold',
            transaction.type === 'income'
              ? 'text-finance-income'
              : 'text-finance-expense'
          )}
        >
          {transaction.type === 'income' ? '+' : '-'}
          {formatCurrency(transaction.amount)}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center gap-4 p-4 rounded-xl border bg-card hover:shadow-md transition-all">
        <CategoryIcon
          category={transaction.category}
          type={transaction.type}
          className="h-12 w-12"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-medium truncate">{transaction.description}</p>
            <Badge variant={transaction.type === 'income' ? 'income' : 'expense'}>
              {transaction.type}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            {transaction.category} • {format(new Date(transaction.date), 'MMM d, yyyy')}
          </p>
          {transaction.notes && (
            <p className="text-sm text-muted-foreground mt-1 truncate">
              {transaction.notes}
            </p>
          )}
        </div>
        <div className="text-right">
          <p
            className={cn(
              'text-lg font-semibold',
              transaction.type === 'income'
                ? 'text-finance-income'
                : 'text-finance-expense'
            )}
          >
            {transaction.type === 'income' ? '+' : '-'}
            {formatCurrency(transaction.amount)}
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => router.push(`/transactions/${transaction._id}/edit`)}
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

      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        title="Delete Transaction"
        description="Are you sure you want to delete this transaction? This action cannot be undone."
        confirmText="Delete"
        onConfirm={handleDelete}
        isLoading={isDeleting}
        variant="destructive"
      />
    </>
  );
}