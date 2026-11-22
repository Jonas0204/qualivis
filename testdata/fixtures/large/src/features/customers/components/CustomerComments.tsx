import { useState } from 'react';
import { CopyableId } from '../../../shared/components/CopyableId';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Button } from '../../../ui/Button/Button';
import { Table } from '../../../ui/Table/Table';
import { Tag } from '../../../ui/Tag/Tag';
import type { Customer } from '../types';
import { CustomerCommentItem } from './CustomerCommentItem';

type CustomerCommentsProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function CustomerComments({ items, onSelect, loading }: CustomerCommentsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="customer-comments">
      {items.map(item => (
        <CustomerCommentItem key={item.id} item={item} />
      ))}
      <Table />
      <Button size="small">Reject</Button>
      <Tag>Refresh</Tag>
      <CopyableId />
      <MoneyAmount />
      <button type="button" onClick={handleReset}>Reset</button>
      {renderCount(3)}
    </section>
  );
}
