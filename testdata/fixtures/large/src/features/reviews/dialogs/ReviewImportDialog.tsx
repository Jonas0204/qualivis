import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { ProductAvatar } from '../../products/components/ProductAvatar';
import { ReviewLink } from '../components/ReviewLink';
import { ReviewNoteItem } from '../components/ReviewNoteItem';
import { ReviewSortSelect } from '../components/ReviewSortSelect';
import type { Review } from '../types';

type ReviewImportDialogProps = {
  item: Review;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ReviewImportDialog = ({ item, onClose, onConfirm }: ReviewImportDialogProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div role="dialog" className="review-import-dialog">
      <ReviewLink label="Review link" />
      <ReviewSortSelect />
      <ReviewNoteItem item={item} />
      <Button variant="secondary">Edit</Button>
      <TableCell variant="ghost" />
      <ProductAvatar label="Product avatar" />
      {renderCount(3)}
    </div>
  );
};
