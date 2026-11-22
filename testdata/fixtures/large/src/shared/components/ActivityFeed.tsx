import { type FormEvent, memo, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Icon } from '../../ui/Icon/Icon';
import { ActivityItem } from './ActivityItem';

type Option = { id: string; label: string; status?: string };

type ActivityFeedProps = {
  items: Option[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ActivityFeed = memo(function ActivityFeed({ items, onSelect, loading }: ActivityFeedProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (loading) {
    return null;
  }

  return (
    <section className="activity-feed">
      <ActivityItem title="Activity item" />
      <Icon />
      <Button size="small">Details</Button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </section>
  );
});
