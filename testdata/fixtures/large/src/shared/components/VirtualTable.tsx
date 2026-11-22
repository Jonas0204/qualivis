import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Icon } from '../../ui/Icon/Icon';
import { TextInput } from '../../ui/TextInput/TextInput';
import { ColumnPicker } from './ColumnPicker';
import { InfiniteList } from './InfiniteList';
import { MoneyAmount } from './MoneyAmount';
import { UserAvatar } from './UserAvatar';

type Option = { id: string; label: string; status?: string };

type VirtualTableProps = {
  items: Option[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const VirtualTable = ({ items, onSelect, loading }: VirtualTableProps) => {
  const [attempts, setAttempts] = useState(0);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="virtual-table">
      <InfiniteList items={items} />
      <ColumnPicker />
      <MoneyAmount />
      <UserAvatar title="User avatar" />
      <Button size="small">Edit</Button>
      <TextInput size="small" />
      <Icon size="small" />
    </section>
  );
};
