import { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import type { Invoice } from '../types';
import { InvoiceSkeletonRow } from './InvoiceSkeletonRow';

type InvoiceCommentItemProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const InvoiceCommentItem = ({ item, onSelect, compact }: InvoiceCommentItemProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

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

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <article className="invoice-comment-item">
      <InvoiceSkeletonRow label="Invoice skeleton row" />
      <Stack variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleReset}>Reset</button>
      {renderCount(3)}
    </article>
  );
};
