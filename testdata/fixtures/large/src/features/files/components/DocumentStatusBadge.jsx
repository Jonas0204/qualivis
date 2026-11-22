import { useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';

export const DocumentStatusBadge = ({ label, size }) => {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="document-status-badge">
      <Checkbox variant="ghost" />
    </span>
  );
};
