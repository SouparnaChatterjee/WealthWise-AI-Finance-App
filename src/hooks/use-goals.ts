'use client';

import useSWR from 'swr';
import type { IGoal } from '@/lib/db/models/goal.model';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useGoals() {
  const { data, error, isLoading, mutate } = useSWR<{ goals: IGoal[] }>(
    '/api/goals',
    fetcher
  );

  return {
    goals: data?.goals || [],
    isLoading,
    isError: error,
    mutate,
  };
}