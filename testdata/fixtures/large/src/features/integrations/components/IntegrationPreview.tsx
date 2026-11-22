import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import { Text } from '../../../ui/Text/Text';
import type { Integration } from '../types';
import { IntegrationPriorityIcon } from './IntegrationPriorityIcon';

type IntegrationPreviewProps = {
  item: Integration;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const IntegrationPreview = ({ item, onSelect, compact }: IntegrationPreviewProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <article className="integration-preview">
      <IntegrationPriorityIcon label="Integration priority icon" />
      <Button>Archive</Button>
      <Inline />
      <Text size="small">Refresh</Text>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </article>
  );
};
