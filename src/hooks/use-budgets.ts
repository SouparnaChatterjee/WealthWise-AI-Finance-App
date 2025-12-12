'use client';

import useSWR from 'swr';
import type { IBudget } from '@/lib/db/models/budget.model';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useBudgets() {
  const { data, error, isLoading, mutate } = useSWR<{ budgets: IBudget[] }>(
    '/api/budgets',
    fetcher
  );

  return {
    budgets: data?.budgets || [],
    isLoading,
    isError: error,
    mutate,
  };
}