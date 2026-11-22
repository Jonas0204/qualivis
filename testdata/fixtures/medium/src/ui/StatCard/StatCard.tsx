import { type ReactNode } from 'react';
import { Card } from '../Card/Card';
import { Portal } from '../Portal/Portal';
import { Sparkline } from '../Sparkline/Sparkline';

type StatCardProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function StatCard({ children, variant, size }: StatCardProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="stat-card">
      <Card size="small" />
      <Sparkline />
      <Portal />
      <time>{formatDate('2024-03-01')}</time>
      {children}
    </div>
  );
}
