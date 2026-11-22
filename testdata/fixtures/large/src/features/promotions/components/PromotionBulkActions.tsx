import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { PromotionQuickView } from '../dialogs/PromotionQuickView';
import { PromotionPicker } from '../forms/PromotionPicker';
import { PromotionNotes } from './PromotionNotes';
import { PromotionPreview } from './PromotionPreview';
import { PromotionSkeletonRow } from './PromotionSkeletonRow';

type PromotionBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const PromotionBulkActions = ({ onAction, disabled }: PromotionBulkActionsProps) => {
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="promotion-bulk-actions">
      {open && <PromotionQuickView onClose={handleClose} />}
      <PromotionPreview />
      <PromotionNotes items={[]} />
      <PromotionSkeletonRow label="Promotion skeleton row" />
      <PromotionPicker />
      <Button size="small">Cancel</Button>
      <Tooltip>Delete</Tooltip>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
