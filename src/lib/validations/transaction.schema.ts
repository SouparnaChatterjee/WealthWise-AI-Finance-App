import { z } from 'zod';

export const transactionSchema = z.object({
  type: z.enum(['income', 'expense'], {
    required_error: 'Transaction type is required',
  }),
  amount: z
    .number({ required_error: 'Amount is required' })
    .positive('Amount must be greater than 0')
    .max(999999.99, 'Amount is too large'),
  category: z
    .string()
    .min(1, 'Category is required'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(200, 'Description is too long'),
  date: z.string().min(1, 'Date is required'),
  notes: z.string().optional(),
  isRecurring: z.boolean().optional().default(false),
});

export const transactionUpdateSchema = transactionSchema.partial();

export type TransactionInput = z.infer<typeof transactionSchema>;
export type TransactionUpdateInput = z.infer<typeof transactionUpdateSchema>;
