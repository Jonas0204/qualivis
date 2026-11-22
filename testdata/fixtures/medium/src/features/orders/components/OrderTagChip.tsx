import { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';

type OrderTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const OrderTagChip = ({ label, size }: OrderTagChipProps) => {
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="order-tag-chip">
      <Stack size="small" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
};
