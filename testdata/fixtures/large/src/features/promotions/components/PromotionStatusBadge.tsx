import { ConfirmDelete } from '../../../shared/components/ConfirmDelete';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';

type PromotionStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function PromotionStatusBadge({ label, size }: PromotionStatusBadgeProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <span className="promotion-status-badge">
      <Checkbox />
      <ConfirmDelete title="Confirm delete" />
      <LoadingOverlay title="Loading overlay" />
    </span>
  );
}
