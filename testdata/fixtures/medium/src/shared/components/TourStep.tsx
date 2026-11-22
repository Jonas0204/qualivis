import { type ChangeEvent, useState } from 'react';
import { Switch } from '../../ui/Switch/Switch';
import { UserAvatar } from './UserAvatar';

type TourStepProps = {
  title?: string;
  compact?: boolean;
};

export function TourStep({ title, compact }: TourStepProps) {
  const [draft, setDraft] = useState('');

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="tour-step">
      <UserAvatar />
      <Switch />
      <input value={draft} onChange={handleDraftChange} />
    </div>
  );
}
