import { memo, type ReactNode } from 'react';
import { Image } from '../Image/Image';
import { SortableHeader } from '../SortableHeader/SortableHeader';

type TableHeadProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TableHead = memo(function TableHead({ children, variant, size }: TableHeadProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="table-head">
      <SortableHeader />
      <Image />
      {children}
    </div>
  );
});
