import { useState } from 'react';
import { AddressForm } from '../../../shared/components/AddressForm';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Stack } from '../../../ui/Stack/Stack';
import { TeamCard } from '../../teams/components/TeamCard';
import { RolePicker } from '../forms/RolePicker';
import { RoleColumnToggle } from './RoleColumnToggle';
import { RoleTooltip } from './RoleTooltip';

type RoleEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function RoleEmptyState({ label, size }: RoleEmptyStateProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="role-empty-state">
      <RoleColumnToggle />
      <RolePicker />
      <RoleTooltip label="Role tooltip" />
      <Stack variant="ghost" />
      <DropdownMenu variant="ghost" />
      <AddressForm />
      <TeamCard />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
}
