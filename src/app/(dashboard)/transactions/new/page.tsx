import { PageHeader } from '@/components/shared/page-header';
import { TransactionForm } from '@/components/transactions/transaction-form';
import { Card, CardContent } from '@/components/ui/card';

export default function NewTransactionPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader
        title="Add Transaction"
        description="Record a new income or expense"
      />

      <Card>
        <CardContent className="p-6">
          <TransactionForm />
        </CardContent>
      </Card>
    </div>
  );
}