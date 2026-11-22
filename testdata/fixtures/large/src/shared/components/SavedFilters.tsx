import { memo } from 'react';
import { Badge } from '../../ui/Badge/Badge';
import { Icon } from '../../ui/Icon/Icon';
import { Stack } from '../../ui/Stack/Stack';

type SavedFiltersProps = {
  title?: string;
  compact?: boolean;
};

export const SavedFilters = memo(function SavedFilters({ title, compact }: SavedFiltersProps) {
  return (
    <div className="saved-filters">
      <Badge variant="secondary">Edit</Badge>
      <Icon />
      <Stack variant="ghost" />
    </div>
  );
});
