export interface Budget {
  id: string;
  userId: string;
  name: string;
  category: string;
  amount: number;
  spent: number;
  period: 'weekly' | 'monthly' | 'yearly';
  startDate: Date;
  endDate: Date;
  color: string;
  isActive: boolean;
  notifications: boolean;
  notificationThreshold: number;
  createdAt: Date;
  updatedAt: Date;
}

export type BudgetPeriod = 'weekly' | 'monthly' | 'yearly';