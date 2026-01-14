import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    label: string;
  };
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
}

const variantStyles = {
  default: 'border-border',
  primary: 'border-l-4 border-l-primary',
  success: 'border-l-4 border-l-alert-success',
  warning: 'border-l-4 border-l-alert-warning',
  danger: 'border-l-4 border-l-alert-danger',
};

export function StatCard({ title, value, icon, trend, variant = 'default', className }: StatCardProps) {
  return (
    <div className={cn('stat-card', variantStyles[variant], className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{value}</p>
          {trend && (
            <div className="mt-2 flex items-center gap-1 text-sm">
              {trend.value >= 0 ? (
                <TrendingUp className="w-4 h-4 text-alert-success" />
              ) : (
                <TrendingDown className="w-4 h-4 text-alert-danger" />
              )}
              <span className={cn(
                'font-medium',
                trend.value >= 0 ? 'text-alert-success' : 'text-alert-danger'
              )}>
                {trend.value >= 0 ? '+' : ''}{trend.value}%
              </span>
              <span className="text-muted-foreground">{trend.label}</span>
            </div>
          )}
        </div>
        <div className="p-3 rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
      </div>
    </div>
  );
}
