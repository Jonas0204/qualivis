import { type ReactNode } from 'react';
import { Box } from '../Box/Box';

type ProgressCircleProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function ProgressCircle({ children, variant, size }: ProgressCircleProps) {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div className="progress-circle">
      <Box />
      {children}
    </div>
  );
}
