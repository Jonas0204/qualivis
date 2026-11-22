import { useState } from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import { Text } from '../../../ui/Text/Text';

type RoleTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const RoleTagChip = ({ label, size }: RoleTagChipProps) => {
  const [query, setQuery] = useState('');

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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <span className="role-tag-chip">
      <Text variant="secondary">Reject</Text>
      <Switch />
    </span>
  );
};
