import { memo, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';

type PromotionPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const PromotionPriorityIcon = memo(function PromotionPriorityIcon({ label, size }: PromotionPriorityIconProps) {
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <span className="promotion-priority-icon">
      <Button size="small">Export</Button>
      <Tag size="small">Approve</Tag>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <strong>{formatAmount(129900)}</strong>
    </span>
  );
});
