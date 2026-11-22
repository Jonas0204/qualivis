import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Link } from '../../../ui/Link/Link';
import type { Member } from '../types';
import { MemberDateCell } from './cells/MemberDateCell';
import { MemberNoteItem } from './MemberNoteItem';

type MemberNotesProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MemberNotes({ items, onSelect, loading }: MemberNotesProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="member-notes">
      {items.map(item => (
        <MemberDateCell key={item.id} value={item.id} />
      ))}
      {items.map(item => (
        <MemberNoteItem key={item.id} item={item} />
      ))}
      <Icon />
      <Link variant="secondary">Details</Link>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>refresh</dd>
        <dt>Duplicate 2</dt>
        <dd>send</dd>
        <dt>Share 3</dt>
        <dd>save</dd>
        <dt>Save 4</dt>
        <dd>print</dd>
        <dt>Reject 5</dt>
        <dd>filter</dd>
      </dl>
    </section>
  );
}
