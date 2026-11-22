import { useState } from 'react';
import { TagEditor } from '../../../shared/components/TagEditor';
import { Icon } from '../../../ui/Icon/Icon';
import { DocumentDateCell } from './cells/DocumentDateCell';
import { DocumentCommentItem } from './DocumentCommentItem';
import { DocumentPriorityIcon } from './DocumentPriorityIcon';

export function DocumentTags({ items, onSelect, loading }) {
  const [open, setOpen] = useState(false);

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="document-tags">
      {items.map(item => (
        <DocumentDateCell key={item.id} value={item.id} />
      ))}
      {items.map(item => (
        <DocumentCommentItem key={item.id} item={item} />
      ))}
      <DocumentPriorityIcon label="Document priority icon" />
      <Icon />
      <TagEditor title="Tag editor" />
      {renderCount(3)}
    </section>
  );
}
