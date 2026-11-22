import { useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import { Text } from '../../../ui/Text/Text';
import type { Role } from '../types';
import { RoleLink } from './RoleLink';

type RoleHistoryItemProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function RoleHistoryItem({ item, onSelect, compact }: RoleHistoryItemProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <article className="role-history-item">
      <RoleLink label="Role link" />
      <Inline size="small" />
      <Text size="small">Duplicate</Text>
    </article>
  );
}
