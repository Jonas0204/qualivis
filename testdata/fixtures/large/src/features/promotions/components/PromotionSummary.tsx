import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Promotion } from '../types';
import { PromotionAttachmentItem } from './PromotionAttachmentItem';
import { PromotionColumnToggle } from './PromotionColumnToggle';
import { PromotionSortSelect } from './PromotionSortSelect';

type PromotionSummaryProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PromotionSummary = ({ item, onSelect, compact }: PromotionSummaryProps) => {
  const [open, setOpen] = useState(false);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="promotion-summary">
      <PromotionAttachmentItem item={item} />
      <PromotionColumnToggle />
      <PromotionSortSelect />
      <Tooltip variant="secondary">Refresh</Tooltip>
      <Button variant="secondary">Approve</Button>
      <time>{formatDate('2024-03-01')}</time>
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>assign</dd>
        <dt>Cancel 2</dt>
        <dd>print</dd>
        <dt>Duplicate 3</dt>
        <dd>duplicate</dd>
        <dt>Send 4</dt>
        <dd>edit</dd>
        <dt>Filter 5</dt>
        <dd>share</dd>
        <dt>Import 6</dt>
        <dd>print</dd>
        <dt>Export 7</dt>
        <dd>refresh</dd>
      </dl>
    </article>
  );
};
