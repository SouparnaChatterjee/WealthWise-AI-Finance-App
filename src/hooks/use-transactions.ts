'use client';

import useSWR from 'swr';
import type { ITransaction } from '@/lib/db/models/transaction.model';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface UseTransactionsOptions {
  type?: 'income' | 'expense';
  category?: string;
  limit?: number;
}

export function useTransactions(options: UseTransactionsOptions = {}) {
  const params = new URLSearchParams();
  if (options.type) params.set('type', options.type);
  if (options.category) params.set('category', options.category);
  if (options.limit) params.set('limit', options.limit.toString());

  const queryString = params.toString();
  const url = `/api/transactions${queryString ? `?${queryString}` : ''}`;

  const { data, error, isLoading, mutate } = useSWR<{ transactions: ITransaction[] }>(
    url,
    fetcher
  );

  return {
    transactions: data?.transactions || [],
    isLoading,
    isError: error,
    mutate,
  };
}