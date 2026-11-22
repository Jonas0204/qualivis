import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Table } from '../../../ui/Table/Table';
import type { Shipment } from '../types';
import { ShipmentLink } from './ShipmentLink';

type ShipmentCommentsProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ShipmentComments = ({ items, onSelect, loading }: ShipmentCommentsProps) => {
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="shipment-comments">
      <ShipmentLink label="Shipment link" />
      <Table variant="ghost" />
      <Icon size="small" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </section>
  );
};
