import { z } from 'zod';

export const budgetSchema = z.object({
  name: z.string().min(1, 'Budget name is required'),
  category: z.string().min(1, 'Category is required'),
  amount: z.number().positive('Amount must be greater than 0'),
  period: z.enum(['weekly', 'monthly', 'yearly']),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  color: z.string().min(1, 'Color is required'),
  notifications: z.boolean().optional().default(true),
  notificationThreshold: z.number().min(50).max(100).optional().default(80),
});

export const budgetUpdateSchema = budgetSchema.partial();

export type BudgetInput = z.infer<typeof budgetSchema>;
export type BudgetUpdateInput = z.infer<typeof budgetUpdateSchema>;
