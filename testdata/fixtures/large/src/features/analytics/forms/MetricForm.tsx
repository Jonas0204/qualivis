import { type FormEvent, useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Card } from '../../../ui/Card/Card';
import { Inline } from '../../../ui/Inline/Inline';
import { MetricIdCell } from '../components/cells/MetricIdCell';
import { MetricHistory } from '../components/MetricHistory';
import { MetricNotes } from '../components/MetricNotes';
import type { Metric, MetricInput } from '../types';

type MetricFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MetricInput) => void;
};

export function MetricForm({ value, onChange, onSubmit }: MetricFormProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <form className="metric-form">
      <MetricHistory items={[]} />
      <MetricNotes items={[]} />
      <MetricIdCell value="–" />
      <Card size="small" />
      <Inline />
      <UserAvatar title="User avatar" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </form>
  );
}
