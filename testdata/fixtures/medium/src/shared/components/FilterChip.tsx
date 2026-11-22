import { type ChangeEvent, useState } from 'react';
import { Text } from '../../ui/Text/Text';
import { TextInput } from '../../ui/TextInput/TextInput';

type FilterChipProps = {
  title?: string;
  compact?: boolean;
};

export function FilterChip({ title, compact }: FilterChipProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <div className="filter-chip">
      <TextInput variant="ghost" />
      <Text variant="secondary">Share</Text>
      <input value={draft} onChange={handleDraftChange} />
      <span className={'dot dot-' + pickColor('open')} />
    </div>
  );
}
