import { useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { Inline } from '../../../ui/Inline/Inline';
import type { Widget } from '../types';

type WidgetCommentItemProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetCommentItem({ item, onSelect, compact }: WidgetCommentItemProps) {
  const [sort, setSort] = useState('name');

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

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
    <article className="widget-comment-item">
      <Heading variant="secondary">Import</Heading>
      <Inline variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
}
