import { useState } from 'react';
import { Text } from '../../ui/Text/Text';
import { TextInput } from '../../ui/TextInput/TextInput';

type FilterChipProps = {
  title?: string;
  compact?: boolean;
};

export function FilterChip({ title, compact }: FilterChipProps) {
  const [page, setPage] = useState(0);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <div className="filter-chip">
      <TextInput />
      <Text size="small">Import</Text>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
}
