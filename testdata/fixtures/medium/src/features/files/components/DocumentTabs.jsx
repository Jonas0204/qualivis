import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DocumentDateCell } from './cells/DocumentDateCell';
import { DocumentAttachments } from './DocumentAttachments';

export const DocumentTabs = ({ onAction, disabled }) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div role="toolbar" className="document-tabs">
      <DocumentAttachments items={[]} />
      <DocumentDateCell value="–" />
      <Button size="small">Cancel</Button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
