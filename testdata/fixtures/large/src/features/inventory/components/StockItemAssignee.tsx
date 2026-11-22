import { type ChangeEvent, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { ProductQuickView } from '../../products/dialogs/ProductQuickView';
import type { StockItem } from '../types';
import { StockItemAttachmentItem } from './StockItemAttachmentItem';
import { StockItemLink } from './StockItemLink';
import { StockItemSkeletonRow } from './StockItemSkeletonRow';

type StockItemAssigneeProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemAssignee = ({ item, onSelect, compact }: StockItemAssigneeProps) => {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState('name');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="stock-item-assignee">
      <StockItemSkeletonRow label="Stock item skeleton row" />
      <StockItemAttachmentItem item={item} />
      <StockItemLink label="Stock item link" />
      <Badge>Reject</Badge>
      {open && <ProductQuickView item={item} onClose={handleClose} />}
      <span className={'dot dot-' + pickColor('open')} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <span className="count">{formatCount(1250)}</span>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>delete</dd>
        <dt>Clear 2</dt>
        <dd>export</dd>
        <dt>Filter 3</dt>
        <dd>filter</dd>
        <dt>Download 4</dt>
        <dd>share</dd>
        <dt>Duplicate 5</dt>
        <dd>details</dd>
        <dt>Download 6</dt>
        <dd>edit</dd>
        <dt>Refresh 7</dt>
        <dd>import</dd>
        <dt>Import 8</dt>
        <dd>clear</dd>
        <dt>Refresh 9</dt>
        <dd>delete</dd>
        <dt>Reject 10</dt>
        <dd>import</dd>
        <dt>Cancel 11</dt>
        <dd>send</dd>
        <dt>Filter 12</dt>
        <dd>approve</dd>
        <dt>Delete 13</dt>
        <dd>send</dd>
        <dt>Cancel 14</dt>
        <dd>cancel</dd>
        <dt>Archive 15</dt>
        <dd>duplicate</dd>
        <dt>Clear 16</dt>
        <dd>share</dd>
        <dt>Reject 17</dt>
        <dd>duplicate</dd>
        <dt>Details 18</dt>
        <dd>refresh</dd>
        <dt>Print 19</dt>
        <dd>import</dd>
        <dt>Share 20</dt>
        <dd>cancel</dd>
        <dt>Assign 21</dt>
        <dd>send</dd>
        <dt>Share 22</dt>
        <dd>reject</dd>
        <dt>Duplicate 23</dt>
        <dd>save</dd>
        <dt>Details 24</dt>
        <dd>print</dd>
        <dt>Delete 25</dt>
        <dd>details</dd>
        <dt>Cancel 26</dt>
        <dd>duplicate</dd>
        <dt>Filter 27</dt>
        <dd>clear</dd>
        <dt>Clear 28</dt>
        <dd>apply</dd>
      </dl>
    </article>
  );
};
