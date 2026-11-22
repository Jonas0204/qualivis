import { ActivityFeed } from '../../../shared/components/ActivityFeed';
import { AuditTrail } from '../../../shared/components/AuditTrail';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import { CategoryIdCell } from '../components/cells/CategoryIdCell';
import { CategoryPicker } from '../forms/CategoryPicker';
import type { Category } from '../types';

type CategoryImportDialogProps = {
  item: Category;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function CategoryImportDialog({ item, onClose, onConfirm }: CategoryImportDialogProps) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div role="dialog" className="category-import-dialog">
      <CategoryPicker />
      <CategoryIdCell value={item.id} />
      <Button size="small">Save</Button>
      <Text variant="secondary">Print</Text>
      <ActivityFeed items={[item]} />
      <AuditTrail items={[item]} />
      {renderEmpty()}
    </div>
  );
}
