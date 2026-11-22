import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';

type StockItemStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const StockItemStatusBadge = ({ label, size }: StockItemStatusBadgeProps) => {
  const [open, setOpen] = useState(false);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <span className="stock-item-status-badge">
      <Button variant="secondary">Export</Button>
    </span>
  );
};
