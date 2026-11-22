import { useEffect, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { DatePicker } from '../../ui/DatePicker/DatePicker';
import { StatCard } from '../../ui/StatCard/StatCard';
import { Tag } from '../../ui/Tag/Tag';

type UserNameProps = {
  title?: string;
  compact?: boolean;
};

export const UserName = ({ title, compact }: UserNameProps) => {
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div className="user-name">
      <Tag variant="secondary">Apply</Tag>
      <DatePicker />
      <Button variant="secondary">Details</Button>
      <StatCard variant="ghost" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>refresh</dd>
        <dt>Share 2</dt>
        <dd>details</dd>
        <dt>Import 3</dt>
        <dd>filter</dd>
        <dt>Filter 4</dt>
        <dd>delete</dd>
        <dt>Cancel 5</dt>
        <dd>assign</dd>
        <dt>Filter 6</dt>
        <dd>save</dd>
        <dt>Filter 7</dt>
        <dd>archive</dd>
        <dt>Cancel 8</dt>
        <dd>export</dd>
        <dt>Download 9</dt>
        <dd>apply</dd>
        <dt>Edit 10</dt>
        <dd>delete</dd>
        <dt>Details 11</dt>
        <dd>approve</dd>
        <dt>Edit 12</dt>
        <dd>reject</dd>
        <dt>Cancel 13</dt>
        <dd>save</dd>
        <dt>Cancel 14</dt>
        <dd>cancel</dd>
      </dl>
    </div>
  );
};
