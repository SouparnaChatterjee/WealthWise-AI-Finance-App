import { cookies } from 'next/headers';
import { redirect, notFound } from 'next/navigation';
import connectDB from '@/lib/db';
import Transaction from '@/lib/db/models/transaction.model';
import { verifyToken } from '@/lib/auth/session';
import { PageHeader } from '@/components/shared/page-header';
import { TransactionCard } from '@/components/transactions/transaction-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/utils/date';
import { formatCurrency } from '@/lib/utils/format';

interface TransactionPageProps {
  params: { id: string };
}

export default async function TransactionPage({ params }: TransactionPageProps) {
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

  const transaction = await Transaction.findOne({
    _id: params.id,
    userId: payload.userId,
  }).lean();

  if (!transaction) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <PageHeader title="Transaction Details" />

      <TransactionCard
        transaction={JSON.parse(JSON.stringify(transaction))}
      />

      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Amount</p>
              <p className="font-semibold">{formatCurrency(transaction.amount)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Type</p>
              <p className="font-semibold capitalize">{transaction.type}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Category</p>
              <p className="font-semibold capitalize">{transaction.category}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-semibold">{formatDate(transaction.date)}</p>
            </div>
          </div>
          {transaction.notes && (
            <div>
              <p className="text-sm text-muted-foreground">Notes</p>
              <p>{transaction.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}