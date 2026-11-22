import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { ConversationPreview } from '../../messaging/components/ConversationPreview';
import { DeleteCustomerDialog } from '../dialogs/DeleteCustomerDialog';
import type { Customer } from '../types';
import { CustomerDateCell } from './cells/CustomerDateCell';
import { CustomerEmptyState } from './CustomerEmptyState';
import { CustomerNotes } from './CustomerNotes';
import { CustomerTags } from './CustomerTags';

type CustomerActivityPanelProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CustomerActivityPanel = ({ items, onSelect, loading }: CustomerActivityPanelProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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
    <section className="customer-activity-panel">
      <CustomerEmptyState label="Customer empty state" />
      <CustomerNotes items={items} />
      {open && <DeleteCustomerDialog item={items[0]} onClose={handleClose} />}
      <CustomerTags items={items} />
      {items.map(item => (
        <CustomerDateCell key={item.id} value={item.id} />
      ))}
      <Button variant="secondary">Export</Button>
      <Heading>Clear</Heading>
      <ConversationPreview item={items[0]} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
