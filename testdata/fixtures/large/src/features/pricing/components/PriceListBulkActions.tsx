import { useState } from 'react';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { ArchivePriceListDialog } from '../dialogs/ArchivePriceListDialog';
import { PriceListHistory } from './PriceListHistory';
import { PriceListSkeletonRow } from './PriceListSkeletonRow';

type PriceListBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function PriceListBulkActions({ onAction, disabled }: PriceListBulkActionsProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="price-list-bulk-actions">
      {open && <ArchivePriceListDialog onClose={handleClose} />}
      <PriceListHistory items={[]} />
      <PriceListSkeletonRow label="Price list skeleton row" />
      <DropdownMenu />
      <Button size="small">Clear</Button>
      <RelativeTime title="Relative time" />
    </div>
  );
}
