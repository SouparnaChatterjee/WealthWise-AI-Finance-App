import { z } from 'zod';

export const goalSchema = z.object({
  name: z
    .string()
    .min(1, 'Goal name is required')
    .max(100, 'Name cannot exceed 100 characters'),
  description: z
    .string()
    .max(500, 'Description cannot exceed 500 characters')
    .optional(),
  targetAmount: z
    .number({ required_error: 'Target amount is required' })
    .positive('Target must be greater than 0'),
  currentAmount: z
    .number()
    .min(0)
    .optional()
    .default(0),
  deadline: z
    .string()
    .or(z.date())
    .transform((val) => new Date(val)),
  category: z.string().optional().default('savings'),
  color: z.string().optional().default('#3B82F6'),
  icon: z.string().optional().default('target'),
});

export const goalUpdateSchema = goalSchema.partial();

export const goalContributionSchema = z.object({
  amount: z
    .number({ required_error: 'Amount is required' })
    .positive('Amount must be greater than 0'),
});

export type GoalInput = z.infer<typeof goalSchema>;
export type GoalUpdateInput = z.infer<typeof goalUpdateSchema>;
export type GoalContributionInput = z.infer<typeof goalContributionSchema>;