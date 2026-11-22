import { type FormEvent, useState } from 'react';
import { ErrorBoundaryFallback } from '../../../shared/components/ErrorBoundaryFallback';
import { PrintButton } from '../../../shared/components/PrintButton';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { MemberStatusBadge } from '../../users/components/MemberStatusBadge';
import { ConversationLink } from '../components/ConversationLink';
import { ConversationNoteItem } from '../components/ConversationNoteItem';
import type { Conversation, ConversationInput } from '../types';

type ConversationGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ConversationInput) => void;
};

export const ConversationGeneralFields = ({ value, onChange, onSubmit }: ConversationGeneralFieldsProps) => {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <form className="conversation-general-fields">
      <ConversationNoteItem />
      <ConversationLink label="Conversation link" />
      <TableCell size="small" />
      <Spinner />
      <ErrorBoundaryFallback title="Error boundary fallback" />
      <PrintButton />
      <MemberStatusBadge label="Member status badge" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>details</dd>
        <dt>Refresh 2</dt>
        <dd>export</dd>
        <dt>Reject 3</dt>
        <dd>refresh</dd>
        <dt>Archive 4</dt>
        <dd>delete</dd>
        <dt>Duplicate 5</dt>
        <dd>approve</dd>
        <dt>Reject 6</dt>
        <dd>edit</dd>
        <dt>Share 7</dt>
        <dd>duplicate</dd>
        <dt>Edit 8</dt>
        <dd>approve</dd>
        <dt>Reject 9</dt>
        <dd>edit</dd>
        <dt>Filter 10</dt>
        <dd>refresh</dd>
        <dt>Apply 11</dt>
        <dd>export</dd>
        <dt>Cancel 12</dt>
        <dd>details</dd>
        <dt>Cancel 13</dt>
        <dd>send</dd>
      </dl>
    </form>
  );
};
