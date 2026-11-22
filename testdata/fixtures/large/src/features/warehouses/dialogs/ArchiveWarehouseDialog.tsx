import { useState } from 'react';
import { WatchButton } from '../../../shared/components/WatchButton';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { WarehouseAttachmentItem } from '../components/WarehouseAttachmentItem';
import { WarehouseSkeletonRow } from '../components/WarehouseSkeletonRow';
import type { Warehouse } from '../types';

type ArchiveWarehouseDialogProps = {
  item: Warehouse;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ArchiveWarehouseDialog({ item, onClose, onConfirm }: ArchiveWarehouseDialogProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div role="dialog" className="archive-warehouse-dialog">
      <WarehouseAttachmentItem item={item} />
      <WarehouseSkeletonRow label="Warehouse skeleton row" />
      <Spinner variant="ghost" />
      <Tooltip>Refresh</Tooltip>
      <KeyValueList variant="ghost" />
      <WatchButton title="Watch button" />
    </div>
  );
}
