import { memo, type ReactNode, useState } from 'react';
import { Image } from '../Image/Image';
import { SortableHeader } from '../SortableHeader/SortableHeader';

type TableHeadProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TableHead = memo(function TableHead({ children, variant, size }: TableHeadProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="table-head">
      <SortableHeader />
      <Image />
      {children}
    </div>
  );
});
