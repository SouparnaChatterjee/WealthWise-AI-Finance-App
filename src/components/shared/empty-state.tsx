import Link from 'next/link';
import {
  Receipt,
  PiggyBank,
  Target,
  TrendingUp,
  Wallet,
  FileText,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const icons = {
  receipt: Receipt,
  'piggy-bank': PiggyBank,
  target: Target,
  'trending-up': TrendingUp,
  wallet: Wallet,
  'file-text': FileText,
};

interface EmptyStateProps {
  icon?: keyof typeof icons;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon = 'file-text',
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  const Icon = icons[icon];

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-sm">{description}</p>
      {(actionLabel && actionHref) && (
        <Link href={actionHref}>
          <Button className="gradient-bg">{actionLabel}</Button>
        </Link>
      )}
      {(actionLabel && onAction) && (
        <Button className="gradient-bg" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}