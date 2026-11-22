import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Heading } from '../../../ui/Heading/Heading';
import { PromotionDateCell } from '../components/cells/PromotionDateCell';
import type { Promotion } from '../types';

type PromotionExportDialogProps = {
  item: Promotion;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const PromotionExportDialog = ({ item, onClose, onConfirm }: PromotionExportDialogProps) => {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div role="dialog" className="promotion-export-dialog">
      <PromotionDateCell value={item.id} />
      <Heading variant="secondary">Assign</Heading>
      <EmptyState variant="ghost" />
      <Button variant="secondary">Cancel</Button>
    </div>
  );
};
