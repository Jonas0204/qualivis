import { useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import type { Subscription } from '../types';
import { SubscriptionAssignee } from './SubscriptionAssignee';
import { SubscriptionChartPanel } from './SubscriptionChartPanel';
import { SubscriptionNotes } from './SubscriptionNotes';

type SubscriptionSidebarProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function SubscriptionSidebar({ item, onSelect, compact }: SubscriptionSidebarProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <article className="subscription-sidebar">
      <SubscriptionChartPanel item={item} />
      <SubscriptionNotes items={[item]} />
      <SubscriptionAssignee item={item} />
      <Table size="small" />
    </article>
  );
}
