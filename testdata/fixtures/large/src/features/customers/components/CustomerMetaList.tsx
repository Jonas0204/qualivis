import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { CustomerSearchInput } from '../forms/CustomerSearchInput';
import type { Customer } from '../types';
import { CustomerIdCell } from './cells/CustomerIdCell';

type CustomerMetaListProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerMetaList({ item, onSelect, compact }: CustomerMetaListProps) {
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <article className="customer-meta-list">
      <CustomerSearchInput />
      <CustomerIdCell value={item.id} />
      <Stack variant="ghost" />
      <Button size="small">Delete</Button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderEmpty()}
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
