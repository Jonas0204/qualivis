import { type FormEvent, useState } from 'react';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Switch } from '../../../ui/Switch/Switch';
import type { Integration } from '../types';
import { IntegrationTagChip } from './IntegrationTagChip';

type IntegrationAssigneeProps = {
  item: Integration;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function IntegrationAssignee({ item, onSelect, compact }: IntegrationAssigneeProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (!item) {
    return null;
  }

  return (
    <article className="integration-assignee">
      <IntegrationTagChip label="Integration tag chip" />
      <KeyValueList variant="ghost" />
      <Switch size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
