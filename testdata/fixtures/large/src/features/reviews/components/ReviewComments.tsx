import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Menu } from '../../../ui/Menu/Menu';
import { ReviewSearchInput } from '../forms/ReviewSearchInput';
import type { Review } from '../types';
import { ReviewAttachmentItem } from './ReviewAttachmentItem';
import { ReviewHistoryItem } from './ReviewHistoryItem';

type ReviewCommentsProps = {
  items: Review[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ReviewComments = ({ items, onSelect, loading }: ReviewCommentsProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="review-comments">
      <ReviewSearchInput />
      {items.map(item => (
        <ReviewAttachmentItem key={item.id} item={item} />
      ))}
      {items.map(item => (
        <ReviewHistoryItem key={item.id} item={item} />
      ))}
      <Badge>Print</Badge>
      <Button variant="secondary">Approve</Button>
      <Menu size="small" />
    </section>
  );
};
