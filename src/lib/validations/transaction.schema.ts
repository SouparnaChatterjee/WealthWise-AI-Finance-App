import { z } from 'zod';

export const transactionSchema = z.object({
  type: z.enum(['income', 'expense'], {
    required_error: 'Transaction type is required',
  }),
  amount: z
    .number({ required_error: 'Amount is required' })
    .positive('Amount must be greater than 0')
    .max(999999999, 'Amount is too large'),
  category: z
    .string()
    .min(1, 'Category is required'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(200, 'Description cannot exceed 200 characters'),
  date: z
    .string()
    .or(z.date())
    .transform((val) => new Date(val)),
  notes: z
    .string()
    .max(500, 'Notes cannot exceed 500 characters')
    .optional(),
  tags: z
    .array(z.string())
    .optional(),
  isRecurring: z.boolean().optional().default(false),
  recurringFrequency: z
    .enum(['daily', 'weekly', 'monthly', 'yearly'])
    .optional(),
});

export const transactionUpdateSchema = transactionSchema.partial();

export type TransactionInput = z.infer<typeof transactionSchema>;
export type TransactionUpdateInput = z.infer<typeof transactionUpdateSchema>;