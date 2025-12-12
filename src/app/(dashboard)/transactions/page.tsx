import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import connectDB from '@/lib/db';
import Transaction from '@/lib/db/models/transaction.model';
import { verifyToken } from '@/lib/auth/session';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { TransactionList } from '@/components/transactions/transaction-list';
import { TransactionFilters } from '@/components/transactions/transaction-filters';

interface TransactionsPageProps {
  searchParams: {
    type?: string;
    category?: string;
    search?: string;
    page?: string;
  };
}

export default async function TransactionsPage({ searchParams }: TransactionsPageProps) {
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

  // Build query
  const query: Record<string, unknown> = { userId: payload.userId };
  
  if (searchParams.type && searchParams.type !== 'all') {
    query.type = searchParams.type;
  }
  
  if (searchParams.category && searchParams.category !== 'all') {
    query.category = searchParams.category;
  }
  
  if (searchParams.search) {
    query.description = { $regex: searchParams.search, $options: 'i' };
  }

  const page = parseInt(searchParams.page || '1');
  const limit = 20;
  const skip = (page - 1) * limit;

  const [transactions, total] = await Promise.all([
    Transaction.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Transaction.countDocuments(query),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="View and manage all your transactions"
      >
        <Link href="/transactions/new">
          <Button className="gradient-bg">
            <Plus className="h-4 w-4 mr-2" />
            Add Transaction
          </Button>
        </Link>
      </PageHeader>

      <TransactionFilters />

      <TransactionList transactions={JSON.parse(JSON.stringify(transactions))} />

      {/* Pagination */}
      {total > limit && (
        <div className="flex justify-center gap-2">
          {page > 1 && (
            <Link href={`/transactions?page=${page - 1}`}>
              <Button variant="outline">Previous</Button>
            </Link>
          )}
          <span className="flex items-center px-4 text-sm text-muted-foreground">
            Page {page} of {Math.ceil(total / limit)}
          </span>
          {page < Math.ceil(total / limit) && (
            <Link href={`/transactions?page=${page + 1}`}>
              <Button variant="outline">Next</Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}