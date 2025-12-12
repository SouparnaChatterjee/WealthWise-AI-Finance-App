import { cookies } from 'next/headers';
import { redirect, notFound } from 'next/navigation';
import connectDB from '@/lib/db';
import Transaction from '@/lib/db/models/transaction.model';
import { verifyToken } from '@/lib/auth/session';
import { PageHeader } from '@/components/shared/page-header';
import { TransactionForm } from '@/components/transactions/transaction-form';
import { Card, CardContent } from '@/components/ui/card';

interface EditTransactionPageProps {
  params: { id: string };
}

export default async function EditTransactionPage({ params }: EditTransactionPageProps) {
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
    <div className="max-w-2xl mx-auto">
      <PageHeader
        title="Edit Transaction"
        description="Update transaction details"
      />

      <Card>
        <CardContent className="p-6">
          <TransactionForm
            transaction={JSON.parse(JSON.stringify(transaction))}
            mode="edit"
          />
        </CardContent>
      </Card>
    </div>
  );
}