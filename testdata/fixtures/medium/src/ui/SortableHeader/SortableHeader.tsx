import { type ReactNode } from 'react';
import { RadioGroup } from '../RadioGroup/RadioGroup';

type SortableHeaderProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const SortableHeader = ({ children, variant, size }: SortableHeaderProps) => {
  return (
    <div className="sortable-header">
      <RadioGroup size="small" />
      {children}
    </div>
  );
};
