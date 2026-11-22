import { useState } from 'react';
import { Text } from '../../../ui/Text/Text';

type ProductStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ProductStatusBadge({ label, size }: ProductStatusBadgeProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <span className="product-status-badge">
      <Text variant="secondary">Apply</Text>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
}
