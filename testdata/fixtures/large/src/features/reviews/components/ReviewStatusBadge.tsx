import { IconButton } from '../../../ui/IconButton/IconButton';

type ReviewStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ReviewStatusBadge = ({ label, size }: ReviewStatusBadgeProps) => {
  return (
    <span className="review-status-badge">
      <IconButton />
    </span>
  );
};
