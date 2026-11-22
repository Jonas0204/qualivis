import { type ReactNode } from 'react';
import { RadioGroup } from '../RadioGroup/RadioGroup';

type SortableHeaderProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const SortableHeader = ({ children, variant, size }: SortableHeaderProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="sortable-header">
      <RadioGroup variant="ghost" />
      {children}
    </div>
  );
};
