import { useState } from 'react';
import { DateLabel } from '../../../../shared/components/DateLabel';
import { TagList } from '../../../../shared/components/TagList';
import { Icon } from '../../../../ui/Icon/Icon';
import { IconButton } from '../../../../ui/IconButton/IconButton';

type MetricOwnerCellProps = {
  value: string;
};

export const MetricOwnerCell = ({ value }: MetricOwnerCellProps) => {
  const [sort, setSort] = useState('name');

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="metric-owner-cell">
      <IconButton variant="ghost" />
      <Icon variant="ghost" />
      <DateLabel title="Date label" />
      <TagList items={[]} />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
};
