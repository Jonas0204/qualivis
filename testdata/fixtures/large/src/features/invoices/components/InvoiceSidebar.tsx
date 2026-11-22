import { useEffect, useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import type { Invoice } from '../types';
import { InvoiceCard } from './InvoiceCard';
import { InvoiceSortSelect } from './InvoiceSortSelect';
import { InvoiceSummary } from './InvoiceSummary';

type InvoiceSidebarProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceSidebar({ item, onSelect, compact }: InvoiceSidebarProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="invoice-sidebar">
      <InvoiceCard item={item} />
      <InvoiceSummary item={item} />
      <InvoiceSortSelect />
      <Stack variant="ghost" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </article>
  );
}
