import { useState } from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';
import type { Widget } from '../types';
import { WidgetLink } from './WidgetLink';
import { WidgetStatusBadge } from './WidgetStatusBadge';

type WidgetRowProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetRow = ({ item, onSelect, compact }: WidgetRowProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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
    <article className="widget-row">
      <WidgetLink label="Widget link" />
      <WidgetStatusBadge label="Widget status badge" />
      <Spinner variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>print</dd>
        <dt>Assign 2</dt>
        <dd>assign</dd>
        <dt>Edit 3</dt>
        <dd>share</dd>
        <dt>Apply 4</dt>
        <dd>approve</dd>
      </dl>
    </article>
  );
};
