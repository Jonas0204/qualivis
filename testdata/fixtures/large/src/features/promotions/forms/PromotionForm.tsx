import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Badge } from '../../../ui/Badge/Badge';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ProductStatusBadge } from '../../products/components/ProductStatusBadge';
import { PromotionOwnerCell } from '../components/cells/PromotionOwnerCell';
import { PromotionMetaList } from '../components/PromotionMetaList';
import { PromotionNoteItem } from '../components/PromotionNoteItem';
import { PromotionImportDialog } from '../dialogs/PromotionImportDialog';
import type { Promotion, PromotionInput } from '../types';

type PromotionFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PromotionInput) => void;
};

export function PromotionForm({ value, onChange, onSubmit }: PromotionFormProps) {
  const [open, setOpen] = useState(false);

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="promotion-form">
      {open && <PromotionImportDialog onClose={handleClose} />}
      <PromotionMetaList />
      <PromotionNoteItem />
      <PromotionOwnerCell value="–" />
      <Alert>Assign</Alert>
      <Badge size="small">Share</Badge>
      <Tooltip variant="secondary">Details</Tooltip>
      <ProductStatusBadge label="Product status badge" />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
