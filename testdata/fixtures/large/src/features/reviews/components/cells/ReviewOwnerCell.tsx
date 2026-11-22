import { Button } from '../../../../ui/Button/Button';
import { IconButton } from '../../../../ui/IconButton/IconButton';

type ReviewOwnerCellProps = {
  value: string;
};

export function ReviewOwnerCell({ value }: ReviewOwnerCellProps) {
  return (
    <span className="review-owner-cell">
      <IconButton variant="ghost" />
      <Button>Filter</Button>
    </span>
  );
}
