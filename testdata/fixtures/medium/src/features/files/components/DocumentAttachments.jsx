import { useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import { DocumentStatusBadge } from './DocumentStatusBadge';
import { DocumentTooltip } from './DocumentTooltip';

export const DocumentAttachments = ({ items, onSelect, loading }) => {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="document-attachments">
      <DocumentStatusBadge label="Document status badge" />
      <DocumentTooltip label="Document tooltip" />
      <Table size="small" />
    </section>
  );
};
