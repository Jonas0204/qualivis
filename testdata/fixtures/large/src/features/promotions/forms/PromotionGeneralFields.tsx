import { CommentBox } from '../../../shared/components/CommentBox';
import { InviteDialog } from '../../../shared/components/InviteDialog';
import { Modal } from '../../../ui/Modal/Modal';
import { PromotionDateCell } from '../components/cells/PromotionDateCell';
import type { Promotion, PromotionInput } from '../types';

type PromotionGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PromotionInput) => void;
};

export function PromotionGeneralFields({ value, onChange, onSubmit }: PromotionGeneralFieldsProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <form className="promotion-general-fields">
      <PromotionDateCell value="–" />
      <Modal size="small" />
      <InviteDialog title="Invite dialog" />
      <CommentBox title="Comment box" />
    </form>
  );
}
