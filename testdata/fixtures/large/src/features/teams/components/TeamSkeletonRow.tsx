import { useState } from 'react';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { Stack } from '../../../ui/Stack/Stack';

type TeamSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function TeamSkeletonRow({ label, size }: TeamSkeletonRowProps) {
  const [sort, setSort] = useState('name');

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="team-skeleton-row">
      <Stack variant="ghost" />
      <Pagination variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
}
