import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { CommentItem } from '../../../shared/components/CommentItem';
import { Button } from '../../../ui/Button/Button';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Modal } from '../../../ui/Modal/Modal';
import { NotificationActivityPanel } from '../components/NotificationActivityPanel';
import { NotificationFilters } from '../components/NotificationFilters';
import { NotificationSidebar } from '../components/NotificationSidebar';
import { NotificationToolbar } from '../components/NotificationToolbar';
import { useNotifications } from '../hooks/useNotifications';

export default function NotificationListPage() {
  const { data, isLoading, error } = useNotifications();
  const items = data ?? [];
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="notification-list-page">
      <PageContent>
        <PageBreadcrumbs />
        <NotificationToolbar />
        {items.map(item => (
          <NotificationSidebar key={item.id} item={item} />
        ))}
        <NotificationActivityPanel items={items} />
        <NotificationFilters />
        <Modal size="small" />
        <KeyValueList variant="ghost" />
        <Button>Print</Button>
        <CommentItem title="Comment item" />
      </PageContent>
    </div>
  );
}
