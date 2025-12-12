import { z } from 'zod';

export const budgetSchema = z.object({
  name: z
    .string()
    .min(1, 'Budget name is required')
    .max(50, 'Name cannot exceed 50 characters'),
  category: z
    .string()
    .min(1, 'Category is required'),
  amount: z
    .number({ required_error: 'Amount is required' })
    .positive('Amount must be greater than 0'),
  period: z
    .enum(['weekly', 'monthly', 'yearly'])
    .default('monthly'),
  startDate: z
    .string()
    .or(z.date())
    .transform((val) => new Date(val)),
  endDate: z
    .string()
    .or(z.date())
    .transform((val) => new Date(val)),
  color: z.string().optional().default('#10B981'),
  notifications: z.boolean().optional().default(true),
  notificationThreshold: z
    .number()
    .min(0)
    .max(100)
    .optional()
    .default(80),
});

export const budgetUpdateSchema = budgetSchema.partial();

export type BudgetInput = z.infer<typeof budgetSchema>;
export type BudgetUpdateInput = z.infer<typeof budgetUpdateSchema>;