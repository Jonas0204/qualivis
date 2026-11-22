import { memo } from 'react';
import { PageTitle } from '../../../shared/components/PageTitle';
import { SavedFilters } from '../../../shared/components/SavedFilters';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { ReviewNoteItem } from './ReviewNoteItem';

type ReviewPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ReviewPriorityIcon = memo(function ReviewPriorityIcon({ label, size }: ReviewPriorityIconProps) {
  return (
    <span className="review-priority-icon">
      <ReviewNoteItem />
      <Toolbar size="small" />
      <PageTitle title="Page title" />
      <SavedFilters title="Saved filters" />
    </span>
  );
});
