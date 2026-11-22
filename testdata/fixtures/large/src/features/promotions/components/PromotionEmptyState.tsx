import { Button } from '../../../ui/Button/Button';
import { PromotionPicker } from '../forms/PromotionPicker';
import { PromotionCommentItem } from './PromotionCommentItem';

type PromotionEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function PromotionEmptyState({ label, size }: PromotionEmptyStateProps) {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <span className="promotion-empty-state">
      <PromotionPicker />
      <PromotionCommentItem />
      <Button size="small">Details</Button>
    </span>
  );
}
