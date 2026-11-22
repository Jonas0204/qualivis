import { useState } from 'react';
import { ImportStepUpload } from '../../../shared/components/ImportStepUpload';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { TeamCard } from '../../teams/components/TeamCard';
import { ArchiveRoleDialog } from '../dialogs/ArchiveRoleDialog';
import type { Role } from '../types';
import { RoleAmountCell } from './cells/RoleAmountCell';
import { RoleCard } from './RoleCard';
import { RoleComments } from './RoleComments';

type RoleSidebarProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RoleSidebar = ({ item, onSelect, compact }: RoleSidebarProps) => {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="role-sidebar">
      {open && <ArchiveRoleDialog item={item} onClose={handleClose} />}
      <RoleComments items={[item]} />
      <RoleCard item={item} />
      <RoleAmountCell value={item.id} />
      <Button>Refresh</Button>
      <UserAvatar />
      <ImportStepUpload />
      <TeamCard item={item} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
