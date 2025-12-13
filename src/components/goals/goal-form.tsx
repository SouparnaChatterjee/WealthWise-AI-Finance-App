'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format, addMonths } from 'date-fns';
import { CalendarIcon, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { goalSchema, type GoalInput } from '@/lib/validations/goal.schema';
import { GOAL_CATEGORIES } from '@/lib/constants/categories';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils/cn';
import type { IGoal } from '@/lib/db/models/goal.model';

const COLORS = [
  '#10B981', '#3B82F6', '#8B5CF6', '#EC4899',
  '#F59E0B', '#EF4444', '#06B6D4', '#6366F1',
];

interface GoalFormProps {
  goal?: IGoal;
  mode?: 'create' | 'edit';
}

export function GoalForm({ goal, mode = 'create' }: GoalFormProps) {
  const router = useRouter();
  const { toast } = useToast();

  const defaultDate = addMonths(new Date(), 6);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<GoalInput>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      name: goal?.name || '',
      description: goal?.description || '',
      targetAmount: goal?.targetAmount || undefined,
      currentAmount: goal?.currentAmount || 0,
      targetDate: goal?.targetDate ? new Date(goal.targetDate).toISOString() : defaultDate.toISOString(),
      category: goal?.category || 'savings',
      color: goal?.color || COLORS[0],
    },
  });

  const selectedColor = watch('color');
  const targetDate = watch('targetDate');

  const onSubmit = async (data: GoalInput) => {
    try {
      const url = '/api/goals';
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to save goal');
      }

      toast({
        title: 'Goal created',
        description: 'Your goal has been created successfully.',
      });

      router.push('/goals');
      router.refresh();
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save goal',
        variant: 'destructive',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Goal Name</Label>
        <Input
          id="name"
          placeholder="e.g., Emergency Fund"
          {...register('name')}
          className="bg-background text-foreground"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description (Optional)</Label>
        <Textarea
          id="description"
          placeholder="What is this goal for?"
          {...register('description')}
          className="bg-background text-foreground"
        />
      </div>

      <div className="space-y-2">
        <Label>Category</Label>
        <Select
          value={watch('category')}
          onValueChange={(value) => setValue('category', value)}
        >
          <SelectTrigger className="bg-background text-foreground">
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {GOAL_CATEGORIES.map((category) => (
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
        {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="targetAmount">Target Amount</Label>
        <div className="relative">
          <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
          <Input
            id="targetAmount"
            type="number"
            step="0.01"
            min="0"
            placeholder="10,000.00"
            className="pl-7 bg-background text-foreground"
            {...register('targetAmount', { valueAsNumber: true })}
          />
        </div>
        {errors.targetAmount && <p className="text-red-500 text-sm">{errors.targetAmount.message}</p>}
      </div>

      <div className="space-y-2">
        <Label>Target Deadline</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal bg-background text-foreground"
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {targetDate ? format(new Date(targetDate), 'PPP') : 'Pick a date'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={targetDate ? new Date(targetDate) : undefined}
              onSelect={(date) => date && setValue('targetDate', date.toISOString())}
              disabled={(date) => date < new Date()}
              initialFocus
            />
          </PopoverContent>
        </Popover>
        {errors.targetDate && <p className="text-red-500 text-sm">{errors.targetDate.message}</p>}
      </div>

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
            'Create Goal'
          )}
        </Button>
      </div>
    </form>
  );
}
