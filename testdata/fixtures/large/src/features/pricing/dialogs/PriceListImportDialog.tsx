import { useState } from 'react';
import { EntityPicker } from '../../../shared/components/EntityPicker';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Stack } from '../../../ui/Stack/Stack';
import { PriceListPicker } from '../forms/PriceListPicker';
import type { PriceList } from '../types';

type PriceListImportDialogProps = {
  item: PriceList;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function PriceListImportDialog({ item, onClose, onConfirm }: PriceListImportDialogProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <div role="dialog" className="price-list-import-dialog">
      <PriceListPicker />
      <Stack variant="ghost" />
      <EmptyState variant="ghost" />
      <EntityPicker />
    </div>
  );
}
