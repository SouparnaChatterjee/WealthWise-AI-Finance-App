'use client';

import { TransactionCard } from './transaction-card';
import { EmptyState } from '@/components/shared/empty-state';
import type { ITransaction } from '@/lib/db/models/transaction.model';

interface TransactionListProps {
  transactions: ITransaction[];
  onRefresh?: () => void;
}

export function TransactionList({ transactions, onRefresh }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <EmptyState
        icon="receipt"
        title="No transactions found"
        description="Add your first transaction to get started tracking your finances."
        actionLabel="Add Transaction"
        actionHref="/transactions/new"
      />
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <TransactionCard
          key={transaction._id.toString()}
          transaction={transaction}
          onDelete={onRefresh}
        />
      ))}
    </div>
  );
}