import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { DocumentIdCell } from './cells/DocumentIdCell';

export const DocumentHistoryItem = ({ item, onSelect, compact }) => {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="document-history-item">
      <DocumentIdCell value={item.id} />
      <Button size="small">Export</Button>
      <DropdownMenu size="small" />
    </article>
  );
};
