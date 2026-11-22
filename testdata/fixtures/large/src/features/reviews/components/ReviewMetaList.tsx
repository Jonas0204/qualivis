import { useState } from 'react';
import { HelpTooltip } from '../../../shared/components/HelpTooltip';
import { NoteEditor } from '../../../shared/components/NoteEditor';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { CustomerAvatar } from '../../customers/components/CustomerAvatar';
import { ReviewSearchInput } from '../forms/ReviewSearchInput';
import type { Review } from '../types';
import { ReviewSkeletonRow } from './ReviewSkeletonRow';

type ReviewMetaListProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReviewMetaList = ({ item, onSelect, compact }: ReviewMetaListProps) => {
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="review-meta-list">
      <ReviewSearchInput />
      <ReviewSkeletonRow label="Review skeleton row" />
      <Icon variant="ghost" />
      <Button>Filter</Button>
      <Tabs variant="ghost" />
      <NoteEditor />
      <HelpTooltip title="Help tooltip" />
      <CustomerAvatar label="Customer avatar" />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </article>
  );
};
