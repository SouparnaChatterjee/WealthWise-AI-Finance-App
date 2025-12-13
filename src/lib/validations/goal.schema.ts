import { z } from 'zod';

export const goalSchema = z.object({
  name: z.string().min(1, 'Goal name is required'),
  description: z.string().optional(),
  targetAmount: z.number().positive('Target amount must be greater than 0'),
  currentAmount: z.number().min(0, 'Current amount cannot be negative').optional().default(0),
  category: z.string().min(1, 'Category is required'),
  targetDate: z.string().min(1, 'Target date is required'),
  color: z.string().min(1, 'Color is required'),
});

export const goalUpdateSchema = goalSchema.partial();

export type GoalInput = z.infer<typeof goalSchema>;
export type GoalUpdateInput = z.infer<typeof goalUpdateSchema>;
