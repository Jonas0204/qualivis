import { type FormEvent, memo, useState } from 'react';
import { Icon } from '../../ui/Icon/Icon';
import { Spinner } from '../../ui/Spinner/Spinner';
import { ActivityFeed } from './ActivityFeed';
import { ChangeDiff } from './ChangeDiff';

type Option = { id: string; label: string; status?: string };

type AuditTrailProps = {
  items: Option[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const AuditTrail = memo(function AuditTrail({ items, onSelect, loading }: AuditTrailProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  if (loading) {
    return null;
  }

  return (
    <section className="audit-trail">
      <ActivityFeed items={items} />
      <ChangeDiff />
      <Icon size="small" />
      <Spinner size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <span className={'dot dot-' + pickColor('open')} />
    </section>
  );
});
