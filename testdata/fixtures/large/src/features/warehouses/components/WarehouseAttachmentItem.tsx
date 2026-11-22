import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import type { Warehouse } from '../types';
import { WarehouseTooltip } from './WarehouseTooltip';

type WarehouseAttachmentItemProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WarehouseAttachmentItem = ({ item, onSelect, compact }: WarehouseAttachmentItemProps) => {
  const [open, setOpen] = useState(false);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <article className="warehouse-attachment-item">
      <WarehouseTooltip label="Warehouse tooltip" />
      <Icon />
      {renderCount(3)}
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
