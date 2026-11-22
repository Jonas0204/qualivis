import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { IntegrationAttachmentItem } from './IntegrationAttachmentItem';

type IntegrationStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const IntegrationStatusBadge = ({ label, size }: IntegrationStatusBadgeProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="integration-status-badge">
      <IntegrationAttachmentItem />
      <Button>Send</Button>
      <Stack variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </span>
  );
};
