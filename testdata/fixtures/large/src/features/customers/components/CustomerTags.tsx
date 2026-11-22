import { type FormEvent, useState } from 'react';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { Select } from '../../../ui/Select/Select';
import { Text } from '../../../ui/Text/Text';
import type { Customer } from '../types';
import { CustomerOwnerCell } from './cells/CustomerOwnerCell';
import { CustomerHistoryItem } from './CustomerHistoryItem';

type CustomerTagsProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CustomerTags = ({ items, onSelect, loading }: CustomerTagsProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="customer-tags">
      {items.map(item => (
        <CustomerOwnerCell key={item.id} value={item.id} />
      ))}
      <CustomerHistoryItem item={items[0]} />
      <Text size="small">Archive</Text>
      <Icon />
      <Select variant="ghost" />
      <UserAvatar title="User avatar" />
      <PhoneNumber />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>clear</dd>
        <dt>Clear 2</dt>
        <dd>save</dd>
        <dt>Clear 3</dt>
        <dd>download</dd>
        <dt>Clear 4</dt>
        <dd>apply</dd>
      </dl>
    </section>
  );
};
