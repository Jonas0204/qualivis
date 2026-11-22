import { type ChangeEvent, useState } from 'react';
import { BulkActionBar } from '../../../shared/components/BulkActionBar';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { PriceListHistoryItem } from './PriceListHistoryItem';

type PriceListEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const PriceListEmptyState = ({ label, size }: PriceListEmptyStateProps) => {
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="price-list-empty-state">
      <PriceListHistoryItem />
      <IconButton variant="ghost" />
      <Button>Refresh</Button>
      <BulkActionBar title="Bulk action bar" />
      <UserAvatar title="User avatar" />
      <span className="count">{formatCount(1250)}</span>
      {renderEmpty()}
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
};
