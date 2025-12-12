'use client';

import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, PiggyBank, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function QuickActions() {
  const actions = [
    {
      label: 'Add Income',
      icon: ArrowUpRight,
      href: '/transactions/new?type=income',
      color: 'bg-finance-income/10 text-finance-income hover:bg-finance-income/20',
    },
    {
      label: 'Add Expense',
      icon: ArrowDownRight,
      href: '/transactions/new?type=expense',
      color: 'bg-finance-expense/10 text-finance-expense hover:bg-finance-expense/20',
    },
    {
      label: 'New Budget',
      icon: PiggyBank,
      href: '/budgets?new=true',
      color: 'bg-finance-savings/10 text-finance-savings hover:bg-finance-savings/20',
    },
    {
      label: 'New Goal',
      icon: Target,
      href: '/goals?new=true',
      color: 'bg-finance-investment/10 text-finance-investment hover:bg-finance-investment/20',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Link key={action.label} href={action.href}>
              <Button
                variant="ghost"
                className={`w-full h-auto py-4 flex-col gap-2 ${action.color}`}
              >
                <action.icon className="h-6 w-6" />
                <span className="text-sm font-medium">{action.label}</span>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}