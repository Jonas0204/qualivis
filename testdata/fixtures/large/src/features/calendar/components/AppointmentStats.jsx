import { useState } from 'react';
import { ConfirmDelete } from '../../../shared/components/ConfirmDelete';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { AppointmentImportDialog } from '../dialogs/AppointmentImportDialog';
import { AppointmentQuickView } from '../dialogs/AppointmentQuickView';
import { AppointmentPicker } from '../forms/AppointmentPicker';
import { AppointmentChartPanel } from './AppointmentChartPanel';
import { AppointmentSummary } from './AppointmentSummary';

export function AppointmentStats({ item, onSelect, compact }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSelect = (id) => {
    setSelected(id);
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
    <article className="appointment-stats">
      <AppointmentSummary item={item} />
      <AppointmentChartPanel item={item} />
      {open && <AppointmentQuickView item={item} onClose={handleClose} />}
      {open && <AppointmentImportDialog item={item} onClose={handleClose} />}
      <AppointmentPicker />
      <Tabs />
      <TableRow variant="ghost" />
      <ConfirmDelete title="Confirm delete" />
      <button type="button" onClick={handleReset}>Reset</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </article>
  );
}
