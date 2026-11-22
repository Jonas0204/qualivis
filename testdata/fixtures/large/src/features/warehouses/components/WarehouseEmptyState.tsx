import { useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { WarehouseStatusBadge } from './WarehouseStatusBadge';

type WarehouseEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WarehouseEmptyState = ({ label, size }: WarehouseEmptyStateProps) => {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="warehouse-empty-state">
      <WarehouseStatusBadge label="Warehouse status badge" />
      <Heading>Delete</Heading>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
};
