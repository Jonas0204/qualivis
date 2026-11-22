import { type FormEvent, useState } from 'react';
import { EmailLink } from '../../../shared/components/EmailLink';
import { PermissionGate } from '../../../shared/components/PermissionGate';
import { Button } from '../../../ui/Button/Button';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { ArchiveTeamDialog } from '../dialogs/ArchiveTeamDialog';
import { TeamImportDialog } from '../dialogs/TeamImportDialog';
import { TeamGeneralFields } from '../forms/TeamGeneralFields';
import type { Team } from '../types';
import { TeamAmountCell } from './cells/TeamAmountCell';
import { TeamNotes } from './TeamNotes';
import { TeamSkeletonRow } from './TeamSkeletonRow';

type TeamActivityPanelProps = {
  items: Team[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const TeamActivityPanel = ({ items, onSelect, loading }: TeamActivityPanelProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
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
    <section className="team-activity-panel">
      {open && <TeamImportDialog item={items[0]} onClose={handleClose} />}
      {open && <ArchiveTeamDialog item={items[0]} onClose={handleClose} />}
      <TeamGeneralFields />
      <TeamNotes items={items} />
      <TeamSkeletonRow label="Team skeleton row" />
      {items.map(item => (
        <TeamAmountCell key={item.id} value={item.id} />
      ))}
      <Button>Cancel</Button>
      <TextInput variant="ghost" />
      <EmailLink />
      <PermissionGate title="Permission gate" />
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
