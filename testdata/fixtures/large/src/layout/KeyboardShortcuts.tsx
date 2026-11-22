import { useState } from 'react';
import { Button } from '../ui/Button/Button';
import { EmptyState } from '../ui/EmptyState/EmptyState';
import { KeyValueList } from '../ui/KeyValueList/KeyValueList';

type KeyboardShortcutsProps = {
  title?: string;
  compact?: boolean;
};

export function KeyboardShortcuts({ title, compact }: KeyboardShortcutsProps) {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div className="keyboard-shortcuts">
      <Button size="small">Apply</Button>
      <KeyValueList />
      <EmptyState />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </div>
  );
}
