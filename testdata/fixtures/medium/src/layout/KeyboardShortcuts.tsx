import { type FormEvent, useState } from 'react';
import { Button } from '../ui/Button/Button';
import { EmptyState } from '../ui/EmptyState/EmptyState';
import { KeyValueList } from '../ui/KeyValueList/KeyValueList';

type KeyboardShortcutsProps = {
  title?: string;
  compact?: boolean;
};

export function KeyboardShortcuts({ title, compact }: KeyboardShortcutsProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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
    <div className="keyboard-shortcuts">
      <Button variant="secondary">Filter</Button>
      <KeyValueList size="small" />
      <EmptyState />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
}
