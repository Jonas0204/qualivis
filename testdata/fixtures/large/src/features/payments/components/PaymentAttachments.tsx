import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { PaymentSearchInput } from '../forms/PaymentSearchInput';
import type { Payment } from '../types';
import { PaymentSortSelect } from './PaymentSortSelect';

type PaymentAttachmentsProps = {
  items: Payment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const PaymentAttachments = ({ items, onSelect, loading }: PaymentAttachmentsProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleReset = () => {
    setQuery('');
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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (loading) {
    return null;
  }

  return (
    <section className="payment-attachments">
      <PaymentSortSelect />
      <PaymentSearchInput />
      <Card size="small" />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Delete 1</dt>
        <dd>duplicate</dd>
        <dt>Archive 2</dt>
        <dd>details</dd>
        <dt>Download 3</dt>
        <dd>refresh</dd>
        <dt>Save 4</dt>
        <dd>clear</dd>
        <dt>Details 5</dt>
        <dd>duplicate</dd>
        <dt>Export 6</dt>
        <dd>reject</dd>
      </dl>
    </section>
  );
};
