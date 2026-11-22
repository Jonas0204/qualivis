import { useState } from 'react';
import { FilterChip } from '../../../shared/components/FilterChip';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { ArchiveSettingDialog } from '../dialogs/ArchiveSettingDialog';
import type { Setting } from '../types';
import { SettingRow } from './SettingRow';

type SettingOverviewProps = {
  item: Setting;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SettingOverview = ({ item, onSelect, compact }: SettingOverviewProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="setting-overview">
      {open && <ArchiveSettingDialog item={item} onClose={handleClose} />}
      <SettingRow item={item} />
      <Button>Delete</Button>
      <Pagination variant="ghost" />
      <FilterChip />
      <UserAvatar />
    </article>
  );
};
