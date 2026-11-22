import { type ChangeEvent, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Inline } from '../../ui/Inline/Inline';

type CopyableIdProps = {
  title?: string;
  compact?: boolean;
};

export const CopyableId = ({ title, compact }: CopyableIdProps) => {
  const [draft, setDraft] = useState('');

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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="copyable-id">
      <Inline size="small" />
      <Button size="small">Reject</Button>
      <input value={draft} onChange={handleDraftChange} />
    </div>
  );
};
