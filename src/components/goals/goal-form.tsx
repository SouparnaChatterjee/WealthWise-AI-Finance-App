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

  const defaultDeadline = addMonths(new Date(), 6);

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
      deadline: goal?.deadline ? new Date(goal.deadline).toISOString() : defaultDeadline.toISOString(),
      category: goal?.category || 'savings',
      color: goal?.color || COLORS[0],
    },
  });

  const selectedColor = watch('color');
  const deadline = watch('deadline');

  const onSubmit = async (data: GoalInput) => {
    try {
      const url = mode === 'edit' ? `/api/goals/${goal?._id}` : '/api/goals';

      const response = await fetch(url, {
        method: mode === 'edit' ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to save goal');
      }

      toast({
        title: mode === 'edit' ? 'Goal updated' : 'Goal created',
        description: `Your goal has been ${mode === 'edit' ? 'updated' : 'created'} successfully.`,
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
      {/* Goal Name */}
      <div className="space-y-2">
        <Label htmlFor="name">Goal Name</Label>
        <Input
          id="name"
          placeholder="e.g., Emergency Fund"
          {...register('name')}
          error={errors.name?.message}
        />
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description (Optional)</Label>
        <Textarea
          id="description"
          placeholder="What is this goal for?"
          {...register('description')}
          error={errors.description?.message}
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
      </div>

      {/* Target Amount */}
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
            className="pl-7"
            {...register('targetAmount', { valueAsNumber: true })}
            error={errors.targetAmount?.message}
          />
        </div>
      </div>

      {/* Current Amount (for edit mode) */}
      {mode === 'edit' && (
        <div className="space-y-2">
          <Label htmlFor="currentAmount">Current Amount</Label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
            <Input
              id="currentAmount"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              className="pl-7"
              {...register('currentAmount', { valueAsNumber: true })}
            />
          </div>
        </div>
      )}

      {/* Deadline */}
      <div className="space-y-2">
        <Label>Target Deadline</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'w-full justify-start text-left font-normal',
                !deadline && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {deadline ? format(new Date(deadline), 'PPP') : 'Pick a date'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={deadline ? new Date(deadline) : undefined}
              onSelect={(date) => date && setValue('deadline', date.toISOString())}
              disabled={(date) => date < new Date()}
              initialFocus
            />
          </PopoverContent>
        </Popover>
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
            mode === 'edit' ? 'Update Goal' : 'Create Goal'
          )}
        </Button>
      </div>
    </form>
  );
}