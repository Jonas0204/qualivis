import { type FormEvent, useEffect, useState } from 'react';
import { BulkActionBar } from '../../../shared/components/BulkActionBar';
import { UserName } from '../../../shared/components/UserName';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { IntegrationImportDialog } from '../dialogs/IntegrationImportDialog';
import { IntegrationAdvancedFields } from '../forms/IntegrationAdvancedFields';
import { IntegrationHistoryItem } from './IntegrationHistoryItem';
import { IntegrationTagChip } from './IntegrationTagChip';

type IntegrationToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const IntegrationToolbar = ({ onAction, disabled }: IntegrationToolbarProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="integration-toolbar">
      <IntegrationAdvancedFields />
      {open && <IntegrationImportDialog onClose={handleClose} />}
      <IntegrationTagChip label="Integration tag chip" />
      <IntegrationHistoryItem />
      <IconButton size="small" />
      <Spinner size="small" />
      <BulkActionBar />
      <UserName />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
