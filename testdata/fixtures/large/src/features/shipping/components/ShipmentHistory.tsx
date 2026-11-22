import { useState } from 'react';
import { SavedFilters } from '../../../shared/components/SavedFilters';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Alert } from '../../../ui/Alert/Alert';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Shipment } from '../types';
import { ShipmentSortSelect } from './ShipmentSortSelect';

type ShipmentHistoryProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ShipmentHistory({ items, onSelect, loading }: ShipmentHistoryProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="shipment-history">
      <ShipmentSortSelect />
      <Button>Download</Button>
      <IconButton />
      <Alert size="small">Send</Alert>
      <SavedFilters />
      <UserAvatar title="User avatar" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className="count">{formatCount(1250)}</span>
    </section>
  );
}
