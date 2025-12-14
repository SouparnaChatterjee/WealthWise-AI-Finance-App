'use client';

import Link from 'next/link';
import { PlusCircle, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
          <p className="text-muted-foreground">View and manage all your transactions</p>
        </div>
        <Link href="/transactions/new">
          <Button className="gradient-bg">
            <PlusCircle className="w-4 h-4 mr-2" />
            Add Transaction
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Income</p>
                <p className="text-3xl font-bold text-finance-income">$4,050.00</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
                <p className="text-3xl font-bold text-finance-expense">$1,355.75</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Net Income</p>
                <p className="text-3xl font-bold text-finance-income">$2,694.25</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="w-5 h-5" />
            Recent Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-lg border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <span>💼</span>
                </div>
                <div>
                  <p className="font-medium">Salary Payment</p>
                  <p className="text-sm text-muted-foreground">Income • Today</p>
                </div>
              </div>
              <span className="font-semibold text-finance-income">+$3,200.00</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <span>🍔</span>
                </div>
                <div>
                  <p className="font-medium">Lunch Restaurant</p>
                  <p className="text-sm text-muted-foreground">Food • Yesterday</p>
                </div>
              </div>
              <span className="font-semibold text-finance-expense">-$25.50</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <span>🏠</span>
                </div>
                <div>
                  <p className="font-medium">Monthly Rent</p>
                  <p className="text-sm text-muted-foreground">Housing • Dec 1</p>
                </div>
              </div>
              <span className="font-semibold text-finance-expense">-$1,200.00</span>
            </div>
          </div>

          <div className="text-center py-8">
            <Link href="/transactions/new">
              <Button className="gradient-bg">
                <PlusCircle className="w-4 h-4 mr-2" />
                Add Your First Transaction
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
