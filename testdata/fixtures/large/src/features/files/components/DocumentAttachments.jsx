import { useState } from 'react';
import { ImportStepUpload } from '../../../shared/components/ImportStepUpload';
import { UserName } from '../../../shared/components/UserName';
import { Icon } from '../../../ui/Icon/Icon';
import { DocumentOwnerCell } from './cells/DocumentOwnerCell';

export function DocumentAttachments({ items, onSelect, loading }) {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="document-attachments">
      <DocumentOwnerCell value="–" />
      <Icon />
      <ImportStepUpload title="Import step upload" />
      <UserName title="User name" />
    </section>
  );
}
