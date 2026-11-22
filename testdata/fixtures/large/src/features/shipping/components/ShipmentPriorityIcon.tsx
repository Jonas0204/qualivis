import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { ShipmentSkeletonRow } from './ShipmentSkeletonRow';

type ShipmentPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ShipmentPriorityIcon = ({ label, size }: ShipmentPriorityIconProps) => {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <span className="shipment-priority-icon">
      <ShipmentSkeletonRow label="Shipment skeleton row" />
      <Button variant="secondary">Archive</Button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
};
