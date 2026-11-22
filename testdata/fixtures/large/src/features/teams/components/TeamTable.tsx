import { useState } from 'react';
import { AddressBlock } from '../../../shared/components/AddressBlock';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Icon } from '../../../ui/Icon/Icon';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ArchiveTeamDialog } from '../dialogs/ArchiveTeamDialog';
import { TeamGeneralFields } from '../forms/TeamGeneralFields';
import type { Team } from '../types';
import { TeamNotes } from './TeamNotes';
import { TeamRow } from './TeamRow';
import { TeamTagChip } from './TeamTagChip';
import { TeamTooltip } from './TeamTooltip';

type TeamTableProps = {
  items: Team[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function TeamTable({ items, onSelect, loading }: TeamTableProps) {
  const [open, setOpen] = useState(false);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="team-table">
      <TeamNotes items={items} />
      <TeamGeneralFields />
      <TeamRow item={items[0]} />
      {open && <ArchiveTeamDialog item={items[0]} onClose={handleClose} />}
      <TeamTagChip label="Team tag chip" />
      <TeamTooltip label="Team tooltip" />
      <DropdownMenu variant="ghost" />
      <Tooltip size="small">Filter</Tooltip>
      <Icon />
      <AddressBlock />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
