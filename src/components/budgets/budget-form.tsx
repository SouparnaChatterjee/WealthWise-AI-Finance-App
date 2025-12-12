'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format, addMonths, addWeeks, addYears, startOfMonth, endOfMonth } from 'date-fns';
import { CalendarIcon, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { budgetSchema, type BudgetInput } from '@/lib/validations/budget.schema';
import { EXPENSE_CATEGORIES } from '@/lib/constants/categories';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils/cn';
import type { IBudget } from '@/lib/db/models/budget.model';

const COLORS = [
  '#10B981', '#3B82F6', '#8B5CF6', '#EC4899',
  '#F59E0B', '#EF4444', '#06B6D4', '#6366F1',
];

interface BudgetFormProps {
  budget?: IBudget;
  mode?: 'create' | 'edit';
}

export function BudgetForm({ budget, mode = 'create' }: BudgetFormProps) {
  const router = useRouter();
  const { toast } = useToast();

  const now = new Date();
  const defaultStartDate = startOfMonth(now);
  const defaultEndDate = endOfMonth(now);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BudgetInput>({
    resolver: zodResolver(budgetSchema),
    defaultValues: {
      name: budget?.name || '',
      category: budget?.category || '',
      amount: budget?.amount || undefined,
      period: budget?.period || 'monthly',
      startDate: budget?.startDate ? new Date(budget.startDate).toISOString() : defaultStartDate.toISOString(),
      endDate: budget?.endDate ? new Date(budget.endDate).toISOString() : defaultEndDate.toISOString(),
      color: budget?.color || COLORS[0],
      notifications: budget?.notifications ?? true,
      notificationThreshold: budget?.notificationThreshold || 80,
    },
  });

  const selectedPeriod = watch('period');
  const selectedColor = watch('color');
  const startDate = watch('startDate');

  // Auto-calculate end date based on period
  const handlePeriodChange = (period: 'weekly' | 'monthly' | 'yearly') => {
    setValue('period', period);
    const start = new Date(startDate);
    let end: Date;

    switch (period) {
      case 'weekly':
        end = addWeeks(start, 1);
        break;
      case 'monthly':
        end = endOfMonth(start);
        break;
      case 'yearly':
        end = addYears(start, 1);
        break;
    }

    setValue('endDate', end.toISOString());
  };

  const onSubmit = async (data: BudgetInput) => {
    try {
      const url = mode === 'edit'
        ? `/api/budgets/${budget?._id}`
        : '/api/budgets';

      const response = await fetch(url, {
        method: mode === 'edit' ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to save budget');
      }

      toast({
        title: mode === 'edit' ? 'Budget updated' : 'Budget created',
        description: `Your budget has been ${mode === 'edit' ? 'updated' : 'created'} successfully.`,
      });

      router.push('/budgets');
      router.refresh();
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save budget',
        variant: 'destructive',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Budget Name */}
      <div className="space-y-2">
        <Label htmlFor="name">Budget Name</Label>
        <Input
          id="name"
          placeholder="e.g., Monthly Groceries"
          {...register('name')}
          error={errors.name?.message}
        />
      </div>

      {/* Category */}
      <div className="space-y-2">
        <Label>Category</Label>
        <Select
          value={watch('category')}
          onValueChange={(value) => setValue('category', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {EXPENSE_CATEGORIES.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  {category.name}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.category && (
          <p className="text-xs text-destructive">{errors.category.message}</p>
        )}
      </div>

      {/* Amount */}
      <div className="space-y-2">
        <Label htmlFor="amount">Budget Amount</Label>
        <div className="relative">
          <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
          <Input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            className="pl-7"
            {...register('amount', { valueAsNumber: true })}
            error={errors.amount?.message}
          />
        </div>
      </div>

      {/* Period */}
      <div className="space-y-2">
        <Label>Budget Period</Label>
        <Select
          value={selectedPeriod}
          onValueChange={handlePeriodChange}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="yearly">Yearly</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Date Range */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Start Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !startDate && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate ? format(new Date(startDate), 'PPP') : 'Pick a date'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={startDate ? new Date(startDate) : undefined}
                onSelect={(date) => {
                  if (date) {
                    setValue('startDate', date.toISOString());
                    handlePeriodChange(selectedPeriod);
                  }
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label>End Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {watch('endDate') ? format(new Date(watch('endDate')), 'PPP') : 'Auto'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={watch('endDate') ? new Date(watch('endDate')) : undefined}
                onSelect={(date) => date && setValue('endDate', date.toISOString())}
                disabled={(date) => date < new Date(startDate)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Color */}
      <div className="space-y-2">
        <Label>Color</Label>
        <div className="flex gap-2">
          {COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className={cn(
                'w-8 h-8 rounded-full transition-all',
                selectedColor === color && 'ring-2 ring-offset-2 ring-primary'
              )}
              style={{ backgroundColor: color }}
              onClick={() => setValue('color', color)}
            />
          ))}
        </div>
      </div>

      {/* Notification Threshold */}
      <div className="space-y-2">
        <Label htmlFor="notificationThreshold">
          Alert Threshold ({watch('notificationThreshold')}%)
        </Label>
        <Input
          id="notificationThreshold"
          type="range"
          min="50"
          max="100"
          step="5"
          className="w-full"
          {...register('notificationThreshold', { valueAsNumber: true })}
        />
        <p className="text-xs text-muted-foreground">
          Get notified when spending reaches this percentage of your budget
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={() => router.back()}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1 gradient-bg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            mode === 'edit' ? 'Update Budget' : 'Create Budget'
          )}
        </Button>
      </div>
    </form>
  );
}