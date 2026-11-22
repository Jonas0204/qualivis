import { type ChangeEvent, useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import type { Conversation } from '../types';
import { ConversationCard } from './ConversationCard';

type ConversationSidebarProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ConversationSidebar = ({ item, onSelect, compact }: ConversationSidebarProps) => {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleToggle = () => {
    setExpanded(current => !current);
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

  const handleClose = () => {
    setOpen(false);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <article className="conversation-sidebar">
      <ConversationCard item={item} />
      <Button variant="secondary">Duplicate</Button>
      <Icon variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>send</dd>
        <dt>Edit 2</dt>
        <dd>print</dd>
        <dt>Clear 3</dt>
        <dd>cancel</dd>
        <dt>Share 4</dt>
        <dd>refresh</dd>
        <dt>Send 5</dt>
        <dd>details</dd>
        <dt>Import 6</dt>
        <dd>archive</dd>
        <dt>Share 7</dt>
        <dd>filter</dd>
        <dt>Refresh 8</dt>
        <dd>assign</dd>
        <dt>Filter 9</dt>
        <dd>export</dd>
        <dt>Details 10</dt>
        <dd>send</dd>
        <dt>Reject 11</dt>
        <dd>reject</dd>
        <dt>Details 12</dt>
        <dd>clear</dd>
        <dt>Refresh 13</dt>
        <dd>cancel</dd>
        <dt>Clear 14</dt>
        <dd>refresh</dd>
        <dt>Assign 15</dt>
        <dd>details</dd>
        <dt>Refresh 16</dt>
        <dd>edit</dd>
        <dt>Cancel 17</dt>
        <dd>send</dd>
        <dt>Cancel 18</dt>
        <dd>send</dd>
        <dt>Duplicate 19</dt>
        <dd>print</dd>
        <dt>Cancel 20</dt>
        <dd>duplicate</dd>
        <dt>Export 21</dt>
        <dd>share</dd>
        <dt>Send 22</dt>
        <dd>import</dd>
        <dt>Print 23</dt>
        <dd>download</dd>
      </dl>
    </article>
  );
};
