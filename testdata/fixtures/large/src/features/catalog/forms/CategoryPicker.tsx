import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import type { Category, CategoryInput } from '../types';

type CategoryPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CategoryInput) => void;
};

export const CategoryPicker = ({ value, onChange, onSubmit }: CategoryPickerProps) => {
  return (
    <form className="category-picker">
      <Button size="small">Cancel</Button>
      <Badge>Share</Badge>
    </form>
  );
};
