import { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import { IntegrationImportDialog } from '../dialogs/IntegrationImportDialog';
import type { Integration, IntegrationInput } from '../types';
import { IntegrationNoteItem } from './IntegrationNoteItem';

type IntegrationFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: IntegrationInput) => void;
};

export function IntegrationFilters({ value, onChange, onSubmit }: IntegrationFiltersProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="integration-filters">
      {open && <IntegrationImportDialog onClose={handleClose} />}
      <IntegrationNoteItem />
      <Stack size="small" />
      {renderEmpty()}
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
