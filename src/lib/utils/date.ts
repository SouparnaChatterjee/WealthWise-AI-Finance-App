import { format, formatDistanceToNow, isToday, isYesterday, startOfMonth, endOfMonth, subMonths } from 'date-fns';

export function formatDate(date: Date | string, pattern: string = 'MMM d, yyyy'): string {
  return format(new Date(date), pattern);
}

export function formatRelativeDate(date: Date | string): string {
  const d = new Date(date);
  
  if (isToday(d)) {
    return `Today at ${format(d, 'h:mm a')}`;
  }
  
  if (isYesterday(d)) {
    return `Yesterday at ${format(d, 'h:mm a')}`;
  }
  
  return format(d, 'MMM d, yyyy');
}

export function formatTimeAgo(date: Date | string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function getMonthRange(monthsAgo: number = 0) {
  const date = subMonths(new Date(), monthsAgo);
  return {
    start: startOfMonth(date),
    end: endOfMonth(date),
  };
}

export function getDateRangeForPeriod(period: 'weekly' | 'monthly' | 'yearly') {
  const now = new Date();
  let start: Date;

  switch (period) {
    case 'weekly':
      start = new Date(now);
      start.setDate(now.getDate() - 7);
      break;
    case 'monthly':
      start = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    case 'yearly':
      start = new Date(now.getFullYear(), 0, 1);
      break;
  }

  return { start, end: now };
}