import { memo } from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { ReviewStatusBadge } from './ReviewStatusBadge';

type ReviewTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ReviewTooltip = memo(function ReviewTooltip({ label, size }: ReviewTooltipProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <span className="review-tooltip">
      <ReviewStatusBadge label="Review status badge" />
      <Spinner />
      <time>{formatDate('2024-03-01')}</time>
    </span>
  );
});
