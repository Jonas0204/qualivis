import { type ChangeEvent, useState } from 'react';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Badge } from '../../../ui/Badge/Badge';
import { Icon } from '../../../ui/Icon/Icon';
import { MemberQuickView } from '../../users/dialogs/MemberQuickView';
import type { Role } from '../types';
import { RoleAttachments } from './RoleAttachments';
import { RolePreview } from './RolePreview';
import { RoleRow } from './RoleRow';

type RoleStatsProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RoleStats = ({ item, onSelect, compact }: RoleStatsProps) => {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="role-stats">
      <RoleRow item={item} />
      <RolePreview item={item} />
      <RoleAttachments items={[item]} />
      <Icon />
      <Badge>Delete</Badge>
      <Avatar />
      <StatusBadge />
      <LastUpdated />
      {open && <MemberQuickView item={item} onClose={handleClose} />}
      <input value={draft} onChange={handleDraftChange} />
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>import</dd>
        <dt>Cancel 2</dt>
        <dd>reject</dd>
        <dt>Download 3</dt>
        <dd>delete</dd>
        <dt>Clear 4</dt>
        <dd>reject</dd>
      </dl>
    </article>
  );
};
