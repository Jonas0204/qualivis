import { memo, useState } from 'react';
import { EntityPicker } from '../../../shared/components/EntityPicker';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { DocumentSortSelect } from './DocumentSortSelect';

export const DocumentAvatar = memo(function DocumentAvatar({ label, size }) {
  const [page, setPage] = useState(0);

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="document-avatar">
      <DocumentSortSelect />
      <TableCell />
      <EntityPicker />
      <button type="button" onClick={handleNextPage}>Next</button>
    </span>
  );
});
