'use client';

import { forwardRef } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils/cn';

interface CurrencyInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  currency?: string;
  error?: string;
}

export const CurrencyInput = forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ className, currency = '$', error, ...props }, ref) => {
    return (
      <div className="relative">
        <span className="absolute left-3 top-2.5 text-muted-foreground">
          {currency}
        </span>
        <Input
          ref={ref}
          type="number"
          step="0.01"
          min="0"
          className={cn('pl-7', className)}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
      </div>
    );
  }
);

CurrencyInput.displayName = 'CurrencyInput';