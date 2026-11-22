import { type FormEvent, useState } from 'react';
import { Tabs } from '../ui/Tabs/Tabs';

type CommandItemProps = {
  title?: string;
  compact?: boolean;
};

export function CommandItem({ title, compact }: CommandItemProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="command-item">
      <Tabs />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
}
