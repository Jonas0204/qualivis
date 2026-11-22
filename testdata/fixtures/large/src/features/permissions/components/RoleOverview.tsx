import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { ShareDialog } from '../../../shared/components/ShareDialog';
import { Stack } from '../../../ui/Stack/Stack';
import { Table } from '../../../ui/Table/Table';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { RoleImportDialog } from '../dialogs/RoleImportDialog';
import type { Role } from '../types';
import { RoleLink } from './RoleLink';
import { RolePreview } from './RolePreview';

type RoleOverviewProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RoleOverview = ({ item, onSelect, compact }: RoleOverviewProps) => {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="role-overview">
      <RolePreview item={item} />
      {open && <RoleImportDialog item={item} onClose={handleClose} />}
      <RoleLink label="Role link" />
      <Stack variant="ghost" />
      <Table size="small" />
      <Tabs variant="ghost" />
      <ShareDialog />
      <DateLabel />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
