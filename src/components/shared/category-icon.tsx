import {
  Home,
  Car,
  Utensils,
  Zap,
  Heart,
  Shield,
  Film,
  ShoppingBag,
  BookOpen,
  User,
  Repeat,
  Plane,
  Gift,
  MoreHorizontal,
  Briefcase,
  Laptop,
  TrendingUp,
  Store,
  DollarSign,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { getCategoryById } from '@/lib/constants/categories';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  car: Car,
  utensils: Utensils,
  zap: Zap,
  heart: Heart,
  shield: Shield,
  film: Film,
  'shopping-bag': ShoppingBag,
  book: BookOpen,
  user: User,
  repeat: Repeat,
  plane: Plane,
  gift: Gift,
  'more-horizontal': MoreHorizontal,
  briefcase: Briefcase,
  laptop: Laptop,
  'trending-up': TrendingUp,
  store: Store,
  'dollar-sign': DollarSign,
  'refresh-cw': RefreshCw,
};

interface CategoryIconProps {
  category: string;
  type: 'income' | 'expense';
  className?: string;
  style?: React.CSSProperties;
}

export function CategoryIcon({ category, type, className, style }: CategoryIconProps) {
  const categoryData = getCategoryById(category, type);
  const Icon = iconMap[categoryData.icon] || MoreHorizontal;

  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-xl',
        className
      )}
      style={{
        backgroundColor: `${categoryData.color}20`,
        color: categoryData.color,
        ...style,
      }}
    >
      <Icon className="h-5 w-5" />
    </div>
  );
}