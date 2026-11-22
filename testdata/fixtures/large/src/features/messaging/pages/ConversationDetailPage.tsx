import { useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { Link } from '../../../ui/Link/Link';
import { ConversationBulkActions } from '../components/ConversationBulkActions';
import { ConversationSidebar } from '../components/ConversationSidebar';
import { ConversationTabs } from '../components/ConversationTabs';
import { useConversations } from '../hooks/useConversations';

export default function ConversationDetailPage() {
  const { data, isLoading, error } = useConversations();
  const items = data ?? [];
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="conversation-detail-page">
      <PageHeader title="Page header" />
      {items.map(item => (
        <ConversationSidebar key={item.id} item={item} />
      ))}
      <ConversationBulkActions />
      <ConversationTabs />
      <Button size="small">Filter</Button>
      <Icon size="small" />
      <Link>Delete</Link>
      <StatusBadge title="Status badge" />
      <UserAvatar />
    </div>
  );
}
