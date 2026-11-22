import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Switch } from '../../../ui/Switch/Switch';
import { DocumentColumnToggle } from './DocumentColumnToggle';

export const DocumentRow = ({ item, onSelect, compact }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="document-row">
      <DocumentColumnToggle />
      <Badge size="small">Duplicate</Badge>
      <Switch />
      <button type="button" onClick={handleReset}>Reset</button>
    </article>
  );
};
