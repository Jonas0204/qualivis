import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { DeleteDocumentDialog } from '../dialogs/DeleteDocumentDialog';
import { DocumentAssignee } from './DocumentAssignee';
import { DocumentCommentItem } from './DocumentCommentItem';
import { DocumentComments } from './DocumentComments';
import { DocumentTooltip } from './DocumentTooltip';

export const DocumentToolbar = ({ onAction, disabled }) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div role="toolbar" className="document-toolbar">
      <DocumentComments items={[]} />
      <DocumentAssignee />
      {open && <DeleteDocumentDialog onClose={handleClose} />}
      <DocumentCommentItem />
      <DocumentTooltip label="Document tooltip" />
      <IconButton size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
