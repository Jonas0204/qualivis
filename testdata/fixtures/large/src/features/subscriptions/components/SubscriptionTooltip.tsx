import { useState } from 'react';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { Button } from '../../../ui/Button/Button';

type SubscriptionTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function SubscriptionTooltip({ label, size }: SubscriptionTooltipProps) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <span className="subscription-tooltip">
      <Button size="small">Details</Button>
      <DateRangeFilter />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>apply</dd>
        <dt>Import 2</dt>
        <dd>reject</dd>
        <dt>Send 3</dt>
        <dd>delete</dd>
        <dt>Assign 4</dt>
        <dd>edit</dd>
      </dl>
    </span>
  );
}
