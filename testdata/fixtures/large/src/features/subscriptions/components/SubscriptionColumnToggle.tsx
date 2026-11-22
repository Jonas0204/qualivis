import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';

type SubscriptionColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function SubscriptionColumnToggle({ onAction, disabled }: SubscriptionColumnToggleProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div role="toolbar" className="subscription-column-toggle">
      <Button variant="secondary">Details</Button>
      <input value={draft} onChange={handleDraftChange} />
    </div>
  );
}
