import { useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { MemberExportDialog } from '../dialogs/MemberExportDialog';
import { MemberQuickView } from '../dialogs/MemberQuickView';
import { MemberGeneralFields } from '../forms/MemberGeneralFields';
import type { Member } from '../types';
import { MemberTags } from './MemberTags';

type MemberSidebarProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberSidebar({ item, onSelect, compact }: MemberSidebarProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="member-sidebar">
      <MemberGeneralFields />
      <MemberTags items={[item]} />
      {open && <MemberQuickView item={item} onClose={handleClose} />}
      {open && <MemberExportDialog item={item} onClose={handleClose} />}
      <EmptyState size="small" />
      <Tooltip variant="secondary">Reject</Tooltip>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Download 1</dt>
        <dd>filter</dd>
        <dt>Duplicate 2</dt>
        <dd>archive</dd>
        <dt>Archive 3</dt>
        <dd>delete</dd>
        <dt>Save 4</dt>
        <dd>apply</dd>
        <dt>Duplicate 5</dt>
        <dd>import</dd>
        <dt>Details 6</dt>
        <dd>apply</dd>
      </dl>
    </article>
  );
}
