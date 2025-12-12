'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TransactionCard } from '@/components/transactions/transaction-card';
import { EmptyState } from '@/components/shared/empty-state';
import type { ITransaction } from '@/lib/db/models/transaction.model';

interface RecentTransactionsProps {
  transactions: ITransaction[];
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Transactions</CardTitle>
        <Link href="/transactions">
          <Button variant="ghost" size="sm" className="gap-1">
            View all
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {transactions.length === 0 ? (
          <EmptyState
            icon="receipt"
            title="No transactions yet"
            description="Start by adding your first transaction"
          />
        ) : (
          <div className="space-y-3">
            {transactions.slice(0, 5).map((transaction) => (
              <TransactionCard
                key={transaction._id.toString()}
                transaction={transaction}
                compact
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}