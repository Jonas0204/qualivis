import { useState } from 'react';
import { FeatureFlag } from '../../../shared/components/FeatureFlag';
import { OnboardingTour } from '../../../shared/components/OnboardingTour';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { RoleAvatar } from '../components/RoleAvatar';
import { RoleSortSelect } from '../components/RoleSortSelect';
import { RoleTooltip } from '../components/RoleTooltip';
import type { Role } from '../types';

type RoleImportDialogProps = {
  item: Role;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const RoleImportDialog = ({ item, onClose, onConfirm }: RoleImportDialogProps) => {
  const [open, setOpen] = useState(false);

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div role="dialog" className="role-import-dialog">
      <RoleAvatar label="Role avatar" />
      <RoleTooltip label="Role tooltip" />
      <RoleSortSelect />
      <Icon size="small" />
      <TableRow />
      <IconButton />
      <OnboardingTour title="Onboarding tour" />
      <FeatureFlag />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
