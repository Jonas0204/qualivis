import { ChangeDiff } from '../../../shared/components/ChangeDiff';
import { ImportWizard } from '../../../shared/components/ImportWizard';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Stack } from '../../../ui/Stack/Stack';

type RoleActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function RoleActionsMenu({ onAction, disabled }: RoleActionsMenuProps) {
  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <div role="toolbar" className="role-actions-menu">
      <Stack />
      <Spinner size="small" />
      <ImportWizard title="Import wizard" />
      <ChangeDiff title="Change diff" />
    </div>
  );
}
