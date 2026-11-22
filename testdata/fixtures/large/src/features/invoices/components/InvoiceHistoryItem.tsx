import { useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Invoice } from '../types';

type InvoiceHistoryItemProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceHistoryItem({ item, onSelect, compact }: InvoiceHistoryItemProps) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <article className="invoice-history-item">
      <Heading>Export</Heading>
      <Tooltip variant="secondary">Reject</Tooltip>
      <button type="button" onClick={handleNextPage}>Next</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </article>
  );
}
