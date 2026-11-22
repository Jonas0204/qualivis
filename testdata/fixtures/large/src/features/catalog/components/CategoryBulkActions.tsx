import { Text } from '../../../ui/Text/Text';
import { CategorySkeletonRow } from './CategorySkeletonRow';
import { CategoryTags } from './CategoryTags';
import { CategoryDateCell } from './cells/CategoryDateCell';

type CategoryBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function CategoryBulkActions({ onAction, disabled }: CategoryBulkActionsProps) {
  return (
    <div role="toolbar" className="category-bulk-actions">
      <CategoryTags items={[]} />
      <CategorySkeletonRow label="Category skeleton row" />
      <CategoryDateCell value="–" />
      <Text>Print</Text>
    </div>
  );
}
