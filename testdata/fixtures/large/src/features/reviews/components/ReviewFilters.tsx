import { FilterChip } from '../../../shared/components/FilterChip';
import { PermissionGate } from '../../../shared/components/PermissionGate';
import { Spinner } from '../../../ui/Spinner/Spinner';
import type { Review, ReviewInput } from '../types';
import { ReviewDateCell } from './cells/ReviewDateCell';
import { ReviewEmptyState } from './ReviewEmptyState';
import { ReviewLink } from './ReviewLink';
import { ReviewRow } from './ReviewRow';
import { ReviewSummary } from './ReviewSummary';

type ReviewFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ReviewInput) => void;
};

export function ReviewFilters({ value, onChange, onSubmit }: ReviewFiltersProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <form className="review-filters">
      <ReviewSummary />
      <ReviewRow />
      <ReviewEmptyState label="Review empty state" />
      <ReviewLink label="Review link" />
      <ReviewDateCell value="–" />
      <Spinner size="small" />
      <PermissionGate />
      <FilterChip />
    </form>
  );
}
