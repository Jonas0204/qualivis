import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Menu } from '../../../ui/Menu/Menu';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import type { Review } from '../types';
import { ReviewOwnerCell } from './cells/ReviewOwnerCell';
import { ReviewAvatar } from './ReviewAvatar';

type ReviewNotesProps = {
  items: Review[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ReviewNotes({ items, onSelect, loading }: ReviewNotesProps) {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="review-notes">
      <ReviewAvatar label="Review avatar" />
      {items.map(item => (
        <ReviewOwnerCell key={item.id} value={item.id} />
      ))}
      <Skeleton />
      <Menu />
      <UserAvatar />
      {renderEmpty()}
    </section>
  );
}
