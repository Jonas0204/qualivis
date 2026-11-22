import { type ChangeEvent, memo, useEffect, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Card } from '../../ui/Card/Card';
import { Stack } from '../../ui/Stack/Stack';
import { Tooltip } from '../../ui/Tooltip/Tooltip';
import { NoteEditor } from './NoteEditor';

type NotesPanelProps = {
  title?: string;
  compact?: boolean;
};

export const NotesPanel = memo(function NotesPanel({ title, compact }: NotesPanelProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="notes-panel">
      <NoteEditor />
      <Card variant="ghost" />
      <Stack size="small" />
      <Tooltip>Assign</Tooltip>
      <Button variant="secondary">Details</Button>
      <button type="button" onClick={handleReset}>Reset</button>
      <input value={draft} onChange={handleDraftChange} />
    </div>
  );
});
