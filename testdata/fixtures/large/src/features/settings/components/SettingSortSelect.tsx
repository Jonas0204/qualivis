import { type FormEvent, useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Badge } from '../../../ui/Badge/Badge';
import { Text } from '../../../ui/Text/Text';
import type { Setting, SettingInput } from '../types';
import { SettingCommentItem } from './SettingCommentItem';

type SettingSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SettingInput) => void;
};

export const SettingSortSelect = ({ value, onChange, onSubmit }: SettingSortSelectProps) => {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <form className="setting-sort-select">
      <SettingCommentItem />
      <Text>Edit</Text>
      <Badge>Duplicate</Badge>
      <UserAvatar />
      <strong>{formatAmount(129900)}</strong>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>apply</dd>
        <dt>Edit 2</dt>
        <dd>apply</dd>
        <dt>Delete 3</dt>
        <dd>refresh</dd>
        <dt>Download 4</dt>
        <dd>refresh</dd>
        <dt>Share 5</dt>
        <dd>cancel</dd>
        <dt>Archive 6</dt>
        <dd>send</dd>
        <dt>Refresh 7</dt>
        <dd>apply</dd>
        <dt>Details 8</dt>
        <dd>send</dd>
      </dl>
    </form>
  );
};
