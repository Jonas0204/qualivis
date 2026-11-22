import { type ReactNode } from 'react';
import { Spinner } from '../Spinner/Spinner';

type TagProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Tag({ children, variant, size }: TagProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="tag">
      <Spinner size="small" />
      {children}
    </div>
  );
}
