import { useEffect, useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Icon } from '../../../ui/Icon/Icon';
import { MetricColumnToggle } from '../components/MetricColumnToggle';
import type { Metric } from '../types';

type DeleteMetricDialogProps = {
  item: Metric;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeleteMetricDialog = ({ item, onClose, onConfirm }: DeleteMetricDialogProps) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  return (
    <div role="dialog" className="delete-metric-dialog">
      <MetricColumnToggle />
      <Avatar />
      <Icon />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleNextPage}>Next</button>
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>reject</dd>
        <dt>Import 2</dt>
        <dd>approve</dd>
        <dt>Save 3</dt>
        <dd>archive</dd>
        <dt>Import 4</dt>
        <dd>export</dd>
        <dt>Print 5</dt>
        <dd>details</dd>
        <dt>Reject 6</dt>
        <dd>delete</dd>
      </dl>
    </div>
  );
};
