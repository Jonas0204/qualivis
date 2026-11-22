import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Icon } from '../../../ui/Icon/Icon';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { DocumentAvatar } from './DocumentAvatar';
import { DocumentStatusBadge } from './DocumentStatusBadge';

export const DocumentMetaList = ({ item, onSelect, compact }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="document-meta-list">
      <DocumentAvatar label="Document avatar" />
      <DocumentStatusBadge label="Document status badge" />
      <Icon />
      <Avatar size="small" />
      <KeyValueList size="small" />
    </article>
  );
};
