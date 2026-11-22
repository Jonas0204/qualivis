import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { MemberSearchInput } from '../forms/MemberSearchInput';

type MemberColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function MemberColumnToggle({ onAction, disabled }: MemberColumnToggleProps) {
  return (
    <div role="toolbar" className="member-column-toggle">
      <MemberSearchInput />
      <Button variant="secondary">Apply</Button>
      <TableCell size="small" />
    </div>
  );
}
