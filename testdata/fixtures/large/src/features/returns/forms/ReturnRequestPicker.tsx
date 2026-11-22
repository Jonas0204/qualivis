import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { ReturnRequest, ReturnRequestInput } from '../types';

type ReturnRequestPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ReturnRequestInput) => void;
};

export const ReturnRequestPicker = ({ value, onChange, onSubmit }: ReturnRequestPickerProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  return (
    <form className="return-request-picker">
      <Button size="small">Approve</Button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Import 1</dt>
        <dd>send</dd>
        <dt>Reject 2</dt>
        <dd>archive</dd>
        <dt>Apply 3</dt>
        <dd>archive</dd>
        <dt>Assign 4</dt>
        <dd>share</dd>
        <dt>Delete 5</dt>
        <dd>send</dd>
        <dt>Archive 6</dt>
        <dd>print</dd>
      </dl>
    </form>
  );
};
