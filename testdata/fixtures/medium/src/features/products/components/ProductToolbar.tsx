import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';
import { ArchiveProductDialog } from '../dialogs/ArchiveProductDialog';
import { ProductTags } from './ProductTags';

type ProductToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function ProductToolbar({ onAction, disabled }: ProductToolbarProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="product-toolbar">
      <ProductTags items={[]} />
      {open && <ArchiveProductDialog onClose={handleClose} />}
      <Icon />
      <Stack variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
