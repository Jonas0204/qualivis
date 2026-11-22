import { useEffect, useState } from 'react';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Button } from '../../../ui/Button/Button';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Stack } from '../../../ui/Stack/Stack';
import { CustomerPicker } from '../forms/CustomerPicker';
import type { Customer } from '../types';
import { CustomerHistoryItem } from './CustomerHistoryItem';

type CustomerRowProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerRow = ({ item, onSelect, compact }: CustomerRowProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <article className="customer-row">
      <CustomerPicker />
      <CustomerHistoryItem item={item} />
      <KeyValueList />
      <Button>Import</Button>
      <Stack size="small" />
      <MoneyAmount title="Money amount" />
    </article>
  );
};
