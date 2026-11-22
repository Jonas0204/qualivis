import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { DeleteDocumentDialog } from '../dialogs/DeleteDocumentDialog';
import { DocumentAssignee } from './DocumentAssignee';
import { DocumentChartPanel } from './DocumentChartPanel';
import { DocumentCommentItem } from './DocumentCommentItem';
import { DocumentHistoryItem } from './DocumentHistoryItem';
import { DocumentPreview } from './DocumentPreview';

export function DocumentStats({ item, onSelect, compact }) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="document-stats">
      <DocumentAssignee item={item} />
      <DocumentChartPanel item={item} />
      {open && <DeleteDocumentDialog item={item} onClose={handleClose} />}
      <DocumentPreview item={item} />
      <DocumentHistoryItem item={item} />
      <DocumentCommentItem item={item} />
      <TableCell size="small" />
      <Icon size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
