import { type FormEvent, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Select } from '../../../ui/Select/Select';

type ConversationTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ConversationTooltip({ label, size }: ConversationTooltipProps) {
  const [draft, setDraft] = useState('');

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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="conversation-tooltip">
      <Select />
      <Icon variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
      <time>{formatDate('2024-03-01')}</time>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <span className="count">{formatCount(1250)}</span>
    </span>
  );
}
