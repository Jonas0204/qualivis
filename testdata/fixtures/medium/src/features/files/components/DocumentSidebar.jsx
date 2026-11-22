import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Stack } from '../../../ui/Stack/Stack';
import { CustomerPicker } from '../../customers/forms/CustomerPicker';
import { DeleteDocumentDialog } from '../dialogs/DeleteDocumentDialog';
import { DocumentDateCell } from './cells/DocumentDateCell';
import { DocumentAssignee } from './DocumentAssignee';
import { DocumentHistory } from './DocumentHistory';
import { DocumentPreview } from './DocumentPreview';
import { DocumentTooltip } from './DocumentTooltip';

export const DocumentSidebar = ({ item, onSelect, compact }) => {
  const [open, setOpen] = useState(false);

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
    <article className="document-sidebar">
      {open && <DeleteDocumentDialog item={item} onClose={handleClose} />}
      <DocumentHistory items={[item]} />
      <DocumentAssignee item={item} />
      <DocumentPreview item={item} />
      <DocumentDateCell value={item.id} />
      <DocumentTooltip label="Document tooltip" />
      <Stack size="small" />
      <IconButton size="small" />
      <CustomerPicker />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
