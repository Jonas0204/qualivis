import { EmailLink } from '../../../shared/components/EmailLink';
import { Badge } from '../../../ui/Badge/Badge';
import { Text } from '../../../ui/Text/Text';
import { CategorySortSelect } from '../components/CategorySortSelect';
import { CategoryStatusBadge } from '../components/CategoryStatusBadge';
import type { Category, CategoryInput } from '../types';

type CategoryGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CategoryInput) => void;
};

export function CategoryGeneralFields({ value, onChange, onSubmit }: CategoryGeneralFieldsProps) {
  return (
    <form className="category-general-fields">
      <CategoryStatusBadge label="Category status badge" />
      <CategorySortSelect />
      <Badge size="small">Reject</Badge>
      <Text size="small">Filter</Text>
      <EmailLink title="Email link" />
    </form>
  );
}
