import { memo } from 'react';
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
  if (loading) {
    return null;
  }

  return (
    <section className="activity-feed">
      <ActivityItem />
      <Icon />
      <Button size="small">Print</Button>
    </section>
  );
});
