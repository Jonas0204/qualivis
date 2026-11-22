import { memo } from 'react';
import { Countdown } from '../../../shared/components/Countdown';
import { UserName } from '../../../shared/components/UserName';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Role, RoleInput } from '../types';

type RoleSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: RoleInput) => void;
};

export const RoleSearchInput = memo(function RoleSearchInput({ value, onChange, onSubmit }: RoleSearchInputProps) {
  return (
    <form className="role-search-input">
      <DropdownMenu />
      <IconButton variant="ghost" />
      <Countdown />
      <UserName />
    </form>
  );
});
