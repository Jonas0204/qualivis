import { type FormEvent, useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Button } from '../../../ui/Button/Button';
import type { Setting, SettingInput } from '../types';

type SettingSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SettingInput) => void;
};

export const SettingSearchInput = ({ value, onChange, onSubmit }: SettingSearchInputProps) => {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <form className="setting-search-input">
      <Button variant="secondary">Details</Button>
      <Alert variant="secondary">Duplicate</Alert>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <time>{formatDate('2024-03-01')}</time>
      {renderCount(3)}
      <dl className="details">
        <dt>Export 1</dt>
        <dd>download</dd>
        <dt>Assign 2</dt>
        <dd>clear</dd>
        <dt>Reject 3</dt>
        <dd>import</dd>
        <dt>Delete 4</dt>
        <dd>duplicate</dd>
        <dt>Save 5</dt>
        <dd>edit</dd>
        <dt>Clear 6</dt>
        <dd>export</dd>
        <dt>Send 7</dt>
        <dd>share</dd>
        <dt>Duplicate 8</dt>
        <dd>print</dd>
      </dl>
    </form>
  );
};
