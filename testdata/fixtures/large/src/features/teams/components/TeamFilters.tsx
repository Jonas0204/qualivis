import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Stack } from '../../../ui/Stack/Stack';
import { ArchiveTeamDialog } from '../dialogs/ArchiveTeamDialog';
import { TeamGeneralFields } from '../forms/TeamGeneralFields';
import type { Team, TeamInput } from '../types';
import { TeamAttachments } from './TeamAttachments';

type TeamFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: TeamInput) => void;
};

export const TeamFilters = ({ value, onChange, onSubmit }: TeamFiltersProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="team-filters">
      {open && <ArchiveTeamDialog onClose={handleClose} />}
      <TeamGeneralFields />
      <TeamAttachments items={[]} />
      <IconButton variant="ghost" />
      <Stack variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
};
