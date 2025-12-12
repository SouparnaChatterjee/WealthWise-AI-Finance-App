'use client';

import { ArrowDownRight, ArrowUpRight, DollarSign, PiggyBank, TrendingUp, Wallet } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';

interface OverviewCardsProps {
  data: {
    totalBalance: number;
    totalIncome: number;
    totalExpenses: number;
    totalSavings: number;
    incomeChange: number;
    expenseChange: number;
  };
}

export function OverviewCards({ data }: OverviewCardsProps) {
  const cards = [
    {
      title: 'Total Balance',
      value: data.totalBalance,
      change: null,
      icon: Wallet,
      gradient: 'from-emerald-500 to-teal-500',
      textColor: 'text-white',
      bgColor: 'gradient-bg',
    },
    {
      title: 'Income',
      value: data.totalIncome,
      change: data.incomeChange,
      icon: ArrowUpRight,
      iconColor: 'text-finance-income',
      bgColor: 'bg-finance-income/10',
    },
    {
      title: 'Expenses',
      value: data.totalExpenses,
      change: data.expenseChange,
      icon: ArrowDownRight,
      iconColor: 'text-finance-expense',
      bgColor: 'bg-finance-expense/10',
    },
    {
      title: 'Savings',
      value: data.totalSavings,
      change: null,
      icon: PiggyBank,
      iconColor: 'text-finance-savings',
      bgColor: 'bg-finance-savings/10',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          className={cn(
            'card-hover overflow-hidden',
            index === 0 && 'gradient-bg border-0'
          )}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p
                className={cn(
                  'text-sm font-medium',
                  index === 0 ? 'text-emerald-100' : 'text-muted-foreground'
                )}
              >
                {card.title}
              </p>
              <div
                className={cn(
                  'p-2 rounded-lg',
                  index === 0 ? 'bg-white/20' : card.bgColor
                )}
              >
                <card.icon
                  className={cn(
                    'h-5 w-5',
                    index === 0 ? 'text-white' : card.iconColor
                  )}
                />
              </div>
            </div>
            <div className="mt-4">
              <p
                className={cn(
                  'text-2xl font-bold',
                  index === 0 ? 'text-white' : ''
                )}
              >
                {formatCurrency(card.value)}
              </p>
              {card.change !== null && (
                <p
                  className={cn(
                    'text-sm mt-1 flex items-center gap-1',
                    card.change >= 0 ? 'text-finance-income' : 'text-finance-expense'
                  )}
                >
                  {card.change >= 0 ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingUp className="h-4 w-4 rotate-180" />
                  )}
                  {Math.abs(card.change).toFixed(1)}% from last month
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}