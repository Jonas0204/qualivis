import { memo, type ReactNode } from 'react';
import { IconButton } from '../IconButton/IconButton';
import { Tooltip } from '../Tooltip/Tooltip';

type CopyButtonProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const CopyButton = memo(function CopyButton({ children, variant, size }: CopyButtonProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="copy-button">
      <IconButton size="small" />
      <Tooltip variant="secondary">Assign</Tooltip>
      <time>{formatDate('2024-03-01')}</time>
      {children}
    </div>
  );
});
