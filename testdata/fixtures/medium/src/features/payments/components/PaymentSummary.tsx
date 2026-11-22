import { useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import { Text } from '../../../ui/Text/Text';
import { InvoiceLink } from '../../invoices/components/InvoiceLink';
import type { Payment } from '../types';
import { PaymentIdCell } from './cells/PaymentIdCell';
import { PaymentAttachmentItem } from './PaymentAttachmentItem';
import { PaymentCommentItem } from './PaymentCommentItem';

type PaymentSummaryProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PaymentSummary = ({ item, onSelect, compact }: PaymentSummaryProps) => {
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="payment-summary">
      <PaymentCommentItem item={item} />
      <PaymentIdCell value={item.id} />
      <PaymentAttachmentItem item={item} />
      <Text size="small">Edit</Text>
      <Table />
      <InvoiceLink label="Invoice link" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <time>{formatDate('2024-03-01')}</time>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>details</dd>
        <dt>Cancel 2</dt>
        <dd>archive</dd>
        <dt>Send 3</dt>
        <dd>approve</dd>
        <dt>Download 4</dt>
        <dd>delete</dd>
        <dt>Duplicate 5</dt>
        <dd>share</dd>
        <dt>Delete 6</dt>
        <dd>import</dd>
      </dl>
    </article>
  );
};
