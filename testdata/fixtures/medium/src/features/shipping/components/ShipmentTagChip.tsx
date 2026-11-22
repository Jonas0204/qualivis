import { memo, useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import { ShipmentCommentItem } from './ShipmentCommentItem';

type ShipmentTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ShipmentTagChip = memo(function ShipmentTagChip({ label, size }: ShipmentTagChipProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <span className="shipment-tag-chip">
      <ShipmentCommentItem />
      <Inline variant="ghost" />
    </span>
  );
});
