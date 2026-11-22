import { useState } from 'react';
import { EmailLink } from '../../../shared/components/EmailLink';
import { Button } from '../../../ui/Button/Button';
import { DocumentAmountCell } from '../components/cells/DocumentAmountCell';
import { DocumentCommentItem } from '../components/DocumentCommentItem';

export const ArchiveDocumentDialog = ({ item, onClose, onConfirm }) => {
  const [selected, setSelected] = useState(null);

  const handleSelect = (id) => {
    setSelected(id);
  };

  return (
    <div role="dialog" className="archive-document-dialog">
      <DocumentAmountCell value={item.id} />
      <DocumentCommentItem item={item} />
      <Button>Import</Button>
      <EmailLink />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
};
