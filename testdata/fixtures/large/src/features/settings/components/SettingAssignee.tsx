import { type ChangeEvent, useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import type { Setting } from '../types';
import { SettingAmountCell } from './cells/SettingAmountCell';
import { SettingCommentItem } from './SettingCommentItem';
import { SettingSkeletonRow } from './SettingSkeletonRow';

type SettingAssigneeProps = {
  item: Setting;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function SettingAssignee({ item, onSelect, compact }: SettingAssigneeProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <article className="setting-assignee">
      <SettingAmountCell value={item.id} />
      <SettingCommentItem item={item} />
      <SettingSkeletonRow label="Setting skeleton row" />
      <Heading variant="secondary">Import</Heading>
    </article>
  );
}
