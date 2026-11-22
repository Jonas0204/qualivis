import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { TicketQuickView } from '../../support/dialogs/TicketQuickView';
import { ArchiveDocumentDialog } from '../dialogs/ArchiveDocumentDialog';
import { DocumentAmountCell } from './cells/DocumentAmountCell';

export const DocumentActivityPanel = ({ items, onSelect, loading }) => {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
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
    <section className="document-activity-panel">
      {open && <ArchiveDocumentDialog item={items[0]} onClose={handleClose} />}
      <DocumentAmountCell value="–" />
      <Badge>Assign</Badge>
      {open && <TicketQuickView item={items[0]} onClose={handleClose} />}
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
