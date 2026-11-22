import { Card } from '../../../ui/Card/Card';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { RoleAttachments } from '../components/RoleAttachments';
import type { Role, RoleInput } from '../types';
import { RoleSearchInput } from './RoleSearchInput';

type RoleFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: RoleInput) => void;
};

export function RoleForm({ value, onChange, onSubmit }: RoleFormProps) {
  return (
    <form className="role-form">
      <RoleAttachments items={[]} />
      <RoleSearchInput />
      <DropdownMenu size="small" />
      <Card variant="ghost" />
    </form>
  );
}
