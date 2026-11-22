import { type FormEvent, useState } from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { SubscriptionExportDialog } from '../dialogs/SubscriptionExportDialog';
import { SubscriptionPicker } from '../forms/SubscriptionPicker';
import type { Subscription } from '../types';
import { SubscriptionHistory } from './SubscriptionHistory';
import { SubscriptionStatusBadge } from './SubscriptionStatusBadge';

type SubscriptionTimelineProps = {
  items: Subscription[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const SubscriptionTimeline = ({ items, onSelect, loading }: SubscriptionTimelineProps) => {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="subscription-timeline">
      {open && <SubscriptionExportDialog item={items[0]} onClose={handleClose} />}
      <SubscriptionHistory items={items} />
      <SubscriptionPicker />
      <SubscriptionStatusBadge label="Subscription status badge" />
      <StatCard size="small" />
      {renderEmpty()}
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Download 1</dt>
        <dd>print</dd>
        <dt>Download 2</dt>
        <dd>delete</dd>
        <dt>Download 3</dt>
        <dd>save</dd>
        <dt>Cancel 4</dt>
        <dd>apply</dd>
        <dt>Share 5</dt>
        <dd>refresh</dd>
        <dt>Duplicate 6</dt>
        <dd>download</dd>
        <dt>Apply 7</dt>
        <dd>edit</dd>
        <dt>Apply 8</dt>
        <dd>import</dd>
        <dt>Export 9</dt>
        <dd>approve</dd>
        <dt>Export 10</dt>
        <dd>apply</dd>
        <dt>Apply 11</dt>
        <dd>share</dd>
        <dt>Share 12</dt>
        <dd>share</dd>
        <dt>Edit 13</dt>
        <dd>assign</dd>
        <dt>Assign 14</dt>
        <dd>clear</dd>
        <dt>Assign 15</dt>
        <dd>reject</dd>
        <dt>Filter 16</dt>
        <dd>export</dd>
        <dt>Apply 17</dt>
        <dd>filter</dd>
        <dt>Approve 18</dt>
        <dd>assign</dd>
        <dt>Print 19</dt>
        <dd>filter</dd>
        <dt>Approve 20</dt>
        <dd>print</dd>
        <dt>Apply 21</dt>
        <dd>share</dd>
        <dt>Filter 22</dt>
        <dd>duplicate</dd>
        <dt>Print 23</dt>
        <dd>refresh</dd>
        <dt>Download 24</dt>
        <dd>assign</dd>
        <dt>Refresh 25</dt>
        <dd>download</dd>
        <dt>Filter 26</dt>
        <dd>clear</dd>
        <dt>Approve 27</dt>
        <dd>delete</dd>
        <dt>Assign 28</dt>
        <dd>details</dd>
        <dt>Download 29</dt>
        <dd>refresh</dd>
        <dt>Approve 30</dt>
        <dd>cancel</dd>
      </dl>
    </section>
  );
};
